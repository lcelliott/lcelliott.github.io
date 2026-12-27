"""GOATIX local alert rehearsal. Python 3.10+, standard library only."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
import json, re, secrets, time
base = Path(__file__).resolve().parent
host = '127.0.0.1:18753'
origin = 'http://' + host
desk = secrets.token_urlsafe(32)
slots = {}
lock = Lock()
assets = {'index.html','studio-loopback.txt','studio-objects.js','studio-illustrations.js','studio-workspace.js','studio-workspace.css','studio-shell.js','studio-shell.css','studio14.css','orbit14.js','motion-r2.js','unbounded.woff2','goatix.png','gix24.svg','goatix24.svg','gix-camera.webp','race24.webp','stand.webp','gix-pilot.webp','pulse14.svg','layers14.svg','trim14.svg','gates13.webp','studio.webmanifest','hello.webp','idle.webp','pocket.webp'}

# Keep nosniff effective even on Windows with stale registry MIME mappings.
types = {'.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
         '.html':'text/html; charset=utf-8','.txt':'text/plain; charset=utf-8',
         '.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp',
         '.png':'image/png','.webmanifest':'application/manifest+json'}

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args): pass
    def reply(self,code,obj,kind='application/json'):
        body = obj if isinstance(obj,bytes) else json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('Content-Type',kind)
        self.send_header('Content-Length',str(len(body)))
        self.send_header('Cache-Control','no-store')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('X-Frame-Options','DENY')
        self.send_header('Content-Security-Policy',"default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' blob: data:; frame-src 'self' about:; connect-src 'self' ws://127.0.0.1:*; object-src 'none'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'")
        self.end_headers()
        self.wfile.write(body)
    def do_GET(self):
        name=self.path.split('?')[0][1:]
        if name in ('','output'): name='index.html'
        path=base/name
        if self.headers.get('Host')!=host or name not in assets or path.is_symlink() or not path.is_file():
            return self.reply(404,{})
        self.reply(200,path.read_bytes(),types.get(path.suffix,'application/octet-stream'))
    def do_POST(self):
        if self.headers.get('Host')!=host or self.headers.get('Origin')!=origin or self.headers.get('Content-Type')!='application/json':
            return self.reply(403,{})
        auth=self.headers.get('Authorization','')
        if not re.fullmatch(r'Bearer [\w-]{43}',auth,flags=re.ASCII):return self.reply(403,{})
        try:
            size=int(self.headers['Content-Length'])
            if not 1<=size<=1500000:raise ValueError()
            body=json.loads(self.rfile.read(size))
            if type(body)!=dict:raise ValueError()
        except (ValueError,TypeError,RecursionError):return self.reply(400,{})
        with lock:
            code,data=self.route(auth[7:],body)
        self.reply(code,data)
    def route(self,key,b):
        now=time.monotonic()
        for slot in slots.values():
            if slot['expires']<now:slot['html']=''
        if self.path=='/read':
            for slot in slots.values():
                if secrets.compare_digest(slot['key'],key):
                    if b.get('last')==slot['seq'] or not slot['html']:return 200,{}
                    return 200,dict(seq=slot['seq'],html=slot['html'],ms=int(1000*(slot['expires']-now)))
            return 403,{}
        if not secrets.compare_digest(key,desk):return 403,{}
        screen=b.get('screen')
        if type(screen)!=str or not re.fullmatch('[a-zA-Z0-9_-]{1,90}',screen):return 400,{}
        if self.path=='/pair':
            if screen not in slots and len(slots)>=24:return 429,{}
            slots[screen]=dict(key=secrets.token_urlsafe(32),seq=0,html='',expires=0)
            return 200,dict(key=slots[screen]['key'])
        if self.path!='/cue':return 404,{}
        if screen not in slots:return 200,dict(sent=False)
        html,seconds=b.get('html'),b.get('seconds')
        if type(html)!=str or not html.startswith('<div ') or type(seconds) not in (int,float) or not 1<=seconds<=15:return 400,{}
        slot=slots[screen]
        slot.update(html=html,seq=slot['seq']+1,expires=now+seconds)
        return 200,dict(sent=True)

if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1',18753),Handler) as http:
        print('Owner only. Open once locally. Do not share or record this address.',flush=True)
        print(origin+'/#desk='+desk,flush=True)
        http.serve_forever()
