#!/usr/bin/env python3
"""Local QA server. GitHub Pages serves the generated files in production."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path

parser=argparse.ArgumentParser()
parser.add_argument('--port',type=int,default=int(os.environ.get('PORT','3000')))
parser.add_argument('--host',default='0.0.0.0')
parser.add_argument('--strictPort',action='store_true',help=argparse.SUPPRESS)
args=parser.parse_args()
root=Path(__file__).resolve().parent.parent
handler=partial(SimpleHTTPRequestHandler,directory=str(root))
print(f'VFD preview listening on {args.host}:{args.port}',flush=True)
ThreadingHTTPServer((args.host,args.port),handler).serve_forever()
