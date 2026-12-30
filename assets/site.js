'use strict';
document.documentElement.classList.add('js');

const normalise = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const track = (event, parameters = {}) => {
  if (/^(www\.)?vancouverfilmdept\.com$/.test(location.hostname) && typeof window.gtag === 'function') window.gtag('event', event, parameters);
};
const menu = document.querySelector('[data-menu]');
const nav = document.querySelector('#primary-nav');
if (menu) menu.hidden = false;
document.querySelectorAll('[data-reset-filters], .saved-toggle').forEach(element => element.hidden = false);
if (menu && nav) menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  menu.textContent = open ? 'Close menu' : 'Menu';
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu && menu.getAttribute('aria-expanded') === 'true') {
    menu.click(); menu.focus();
  }
});

let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem('vfd-shortlist') || '[]').filter(x => typeof x === 'string')); } catch { /* Storage is optional. */ }
const shareSelection = new URLSearchParams(location.search).get('ids');
if (shareSelection) saved = new Set(shareSelection.split(',').filter(id => /^[a-z0-9-]+$/.test(id)));
const saveButtons = [...document.querySelectorAll('[data-save]')];
const suppliers = [...document.querySelectorAll('[data-supplier]')];
const catalogue = document.querySelector('[data-catalogue]');
if (catalogue) {
  const valid = new Set(catalogue.dataset.catalogue.split(','));
  saved = new Set([...saved].filter(id => valid.has(id)));
}
function updateSaved() {
  saveButtons.forEach(button => {
    const selected = saved.has(button.dataset.save);
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = selected ? 'Saved' : 'Save';
  });
  document.querySelectorAll('[data-shortlist-count]').forEach(el => el.textContent = saved.size);
  document.querySelectorAll('[data-shortlist-panel]').forEach(el => el.hidden = !saved.size);
  document.querySelectorAll('[data-shortlist-brief]').forEach(el => {
    const url = new URL(el.href, location.origin);
    if (saved.size) url.searchParams.set('ids', [...saved].join(',')); else url.searchParams.delete('ids');
    el.href = url.pathname + url.search;
  });
}
function persistSaved() { try { localStorage.setItem('vfd-shortlist', JSON.stringify([...saved])); } catch { /* In-memory shortlist still works. */ } }
saveButtons.forEach(button => {
  button.hidden = false;
  button.addEventListener('click', () => {
    const id = button.dataset.save;
    if (saved.has(id)) saved.delete(id); else saved.add(id);
    persistSaved(); updateSaved();
    track('shortlist_changed', { supplier_count: saved.size });
    if (filterForm) { renderDirectory(); syncFilterURL(); }
  });
});
updateSaved();

async function copyText(value, fallback) {
  try {
    if (!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(value); return true;
  } catch {
    if (fallback) { fallback.hidden = false; fallback.value = value; fallback.focus(); fallback.select(); }
    return false;
  }
}
document.querySelectorAll('[data-share]').forEach(button => {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const url = new URL('/directory/', location.origin);
    if (button.dataset.share === 'shortlist' && saved.size) {
      url.searchParams.set('ids', [...saved].join(',')); url.searchParams.set('saved', '1');
    } else if (filterForm) {
      if (search?.value.trim()) url.searchParams.set('q', search.value.trim());
      if (currentCategory()) url.searchParams.set('category', currentCategory());
      if (savedOnly?.checked) url.searchParams.set('saved', '1');
      if (shareSelection && saved.size) url.searchParams.set('ids', [...saved].join(','));
    }
    const fallback = document.querySelector('[data-share-fallback]');
    const ok = await copyText(url.href, fallback);
    const status = document.querySelector('[data-directory-status]');
    if (status) status.textContent = ok ? 'Link copied. Share it with your production team.' : 'Select and copy the link below.';
  });
});
document.querySelectorAll('[data-clear-saved]').forEach(button => button.addEventListener('click', () => {
  saved.clear(); persistSaved(); updateSaved(); if (filterForm) { renderDirectory(); syncFilterURL(); }
}));

const filterForm = document.querySelector('[data-filter-form]');
const search = filterForm?.querySelector('[name=q]');
const category = filterForm?.querySelector('[name=category]');
const savedOnly = document.querySelector('[data-saved-only]');
const count = document.querySelector('[data-result-count]');
const empty = document.querySelector('[data-empty]');
const modelHint = document.querySelector('[data-model-hint]');
const modelPattern = /\b(venice|burano|fx3|fx6|fx9|alexa|komodo|arri|cooke|zeiss|angenieux|anamorphic|premista|sony)\b/i;
function currentCategory() { return category?.value || filterForm?.dataset.category || ''; }
function renderDirectory() {
  if (!filterForm) return;
  const query = normalise(search?.value);
  const tokens = query.split(/\s+/).filter(Boolean);
  const selectedCategory = currentCategory();
  const base = suppliers.filter(card => (!selectedCategory || card.dataset.categories.split('|').includes(selectedCategory)) && (!savedOnly?.checked || saved.has(card.dataset.supplier)));
  let matches = base.filter(card => tokens.every(token => normalise(card.dataset.search).includes(token)));
  const modelFallback = matches.length === 0 && modelPattern.test(query) && (!selectedCategory || selectedCategory === 'Camera & Lenses');
  if (modelFallback) matches = base.filter(card => card.dataset.categories.split('|').includes('Camera & Lenses'));
  if (modelHint) {
    modelHint.hidden = !modelFallback;
    if (modelFallback) modelHint.textContent = `Looking for “${search.value.trim()}”? These camera suppliers are starting points. This directory does not verify model inventory. Ask the supplier about the exact package and dates.`;
  }
  const visible = new Set(matches);
  suppliers.forEach(card => card.hidden = !visible.has(card));
  if (count) count.textContent = modelFallback ? `${matches.length} camera suppliers to ask` : `${matches.length} ${matches.length === 1 ? 'result' : 'results'}`;
  if (empty) empty.hidden = matches.length > 0;
}
function syncFiltersFromURL() {
  if (!filterForm) return;
  const params = new URLSearchParams(location.search);
  if (search) search.value = params.get('q') || '';
  if (category) {
    const candidate = params.get('category') || '';
    category.value = [...category.options].some(option => option.value === candidate) ? candidate : '';
  }
  if (savedOnly) savedOnly.checked = params.get('saved') === '1';
  renderDirectory();
}
function syncFilterURL() {
  const params = new URLSearchParams();
  if (search?.value.trim()) params.set('q', search.value.trim());
  if (category?.value) params.set('category', category.value);
  if (savedOnly?.checked) params.set('saved', '1');
  if (shareSelection && saved.size) params.set('ids', [...saved].join(','));
  history.replaceState(null, '', location.pathname + (params.size ? '?' + params : '') + location.hash);
}
if (filterForm) {
  syncFiltersFromURL();
  filterForm.addEventListener('submit', event => {
    event.preventDefault(); renderDirectory(); syncFilterURL();
    track('directory_search', { result_count: suppliers.filter(card => !card.hidden).length, category: currentCategory() || 'All' });
  });
  search?.addEventListener('input', () => { renderDirectory(); syncFilterURL(); });
  category?.addEventListener('change', () => { renderDirectory(); syncFilterURL(); });
  savedOnly?.addEventListener('change', () => { renderDirectory(); syncFilterURL(); });
  document.querySelectorAll('[data-reset-filters]').forEach(button => button.addEventListener('click', () => {
    if (search) search.value = ''; if (category) category.value = ''; if (savedOnly) savedOnly.checked = false;
    renderDirectory(); syncFilterURL(); search?.focus();
  }));
  window.addEventListener('popstate', syncFiltersFromURL);
}

document.querySelectorAll('[data-supplier-link]').forEach(link => link.addEventListener('click', () => {
  track('supplier_website_opened', {supplier_id: link.dataset.supplierLink});
}));
document.querySelectorAll('[data-guide-link]').forEach(link => link.addEventListener('click', () => track('guide_opened', {guide_id: link.dataset.guideLink})));

const briefForm = document.querySelector('[data-brief-form]');
if (briefForm) {
  briefForm.hidden = false;
  const params = new URLSearchParams(location.search);
  const service = briefForm.querySelector('[name=service]');
  if (params.get('service') && [...service.options].some(option => option.value === params.get('service'))) service.value = params.get('service');
  const start = briefForm.querySelector('[name=start]');
  const end = briefForm.querySelector('[name=end]');
  const locationField = briefForm.querySelector('[name=location]');
  const projectFields = [start, end, locationField, briefForm.querySelector('[name=budget]')];
  const isProjectEnquiry = () => ['Camera & lens rentals', 'Production support'].includes(service.value);
  const updateServiceFields = () => {
    const project = isProjectEnquiry();
    projectFields.forEach(field => { field.closest('.field').hidden = !project; field.disabled = !project; });
    locationField.required = project;
    briefForm.querySelector('[data-details-help]').textContent = project ? 'Include crew, equipment, deliverables and any prep or delivery requirements.' : 'For a listing or correction, include the business name, website and a source we can check.';
  };
  updateServiceFields();
  service.addEventListener('change', updateServiceFields);
  const response = document.querySelector('[data-brief-preview]');
  const output = document.querySelector('[data-brief-output]');
  const email = document.querySelector('[data-email-draft]');
  const status = document.querySelector('[data-brief-status]');
  const error = document.querySelector('[data-brief-error]');
  const supplierData = JSON.parse(document.querySelector('#supplier-names').textContent);
  if (params.get('listing') && Object.hasOwn(supplierData, params.get('listing'))) {
    briefForm.querySelector('[name=details]').value = 'Listing: ' + supplierData[params.get('listing')] + '\n\nSuggested correction and source:\n';
  }
  const selected = params.get('ids')?.split(',').filter(id => Object.hasOwn(supplierData, id)) || [];
  const shortlistLabel = document.querySelector('[data-brief-shortlist]');
  if (selected.length) { shortlistLabel.hidden = false; shortlistLabel.textContent = 'Your shortlist: ' + selected.map(id => supplierData[id]).join(', ') + '.'; }
  const checkDates = () => {
    end.setCustomValidity(start.value && end.value && end.value < start.value ? 'Choose an end date on or after the start date.' : '');
  };
  start.addEventListener('change', checkDates); end.addEventListener('change', checkDates);
  const clearPreview = () => { response.hidden = true; error.textContent = ''; };
  briefForm.addEventListener('input', clearPreview);
  briefForm.addEventListener('change', clearPreview);
  briefForm.addEventListener('submit', event => {
    event.preventDefault(); checkDates(); if (!briefForm.reportValidity()) return;
    const values = Object.fromEntries(new FormData(briefForm));
    const body = [
      'VANCOUVER FILM DEPT | PROJECT ENQUIRY', '',
      `Name: ${values.name.trim()}`, `Email: ${values.email.trim()}`,
      `Company / production: ${values.company.trim() || 'Not specified'}`,
      `Help needed: ${values.service}`,
      ...(isProjectEnquiry() ? [
        `Dates: ${values.start || 'To be confirmed'} to ${values.end || 'To be confirmed'}`,
        `Location: ${values.location.trim()}`, `Budget: ${values.budget.trim() || 'Not specified'}`,
      ] : []),
      ...(selected.length ? ['', 'Supplier shortlist:', ...selected.map(id => '- ' + supplierData[id])] : []),
      '', 'PROJECT / EQUIPMENT BRIEF', values.details.trim(), '',
      'Please let me know what further information would help.',
    ].join('\n');
    output.value = body;
    const subject = 'VFD enquiry: ' + values.service;
    const mailto = 'mailto:vancouverfilmdept@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    const tooLong = mailto.length > 7000;
    email.hidden = tooLong;
    email.href = tooLong ? 'mailto:vancouverfilmdept@gmail.com' : mailto;
    error.textContent = tooLong ? 'This brief is too long for a reliable email link. Copy it below and paste it into an email to vancouverfilmdept@gmail.com.' : '';
    response.hidden = false; response.focus(); status.textContent = '';
    track('brief_prepared', {service: values.service});
  });
  email.addEventListener('click', () => {
    status.textContent = 'Your email app should open. Review and send the message there. If it does not open, copy the brief and email vancouverfilmdept@gmail.com.';
    track('email_draft_opened');
  });
  document.querySelector('[data-copy-brief]').addEventListener('click', async () => {
    const ok = await copyText(output.value, output);
    status.textContent = ok ? 'Brief copied. Paste it into an email to vancouverfilmdept@gmail.com.' : 'Select and copy the brief above, then paste it into your email.';
    if (ok) track('brief_copied');
  });
}

// Keep historic view bookmarks useful after moving to ordinary pages.
const legacyViews = {'#hub-view':'/directory/', '#wiki-view':'/guides/', '#news-view':'/industry-resources/'};
if (location.pathname === '/' && legacyViews[location.hash]) location.replace(legacyViews[location.hash]);

// Retain the site's existing analytics property, only on its production domain.
// Never send form values, brief text or raw search terms in custom events.
if (/^(www\.)?vancouverfilmdept\.com$/.test(location.hostname)) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-DBSM2V8XBX');
  const analytics = document.createElement('script');
  analytics.async = true;
  analytics.src = 'https://www.googletagmanager.com/gtag/js?id=G-DBSM2V8XBX';
  document.head.appendChild(analytics);
}
