"""Optional local Gemini proxy. No API key is sent to the browser."""
import os,json,urllib.request,urllib.error,re
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
ROOT=Path(__file__).resolve().parent
os.chdir(ROOT)
class Handler(SimpleHTTPRequestHandler):
 def do_POST(self):
  if self.path!='/api/pixel': self.send_error(404);return
  try:
   n=int(self.headers.get('Content-Length','0'))
   if not 0<n<=4096: self.send_error(400);return
   q=json.loads(self.rfile.read(n))['question']
   if not isinstance(q,str) or len(q)>500: self.send_error(400);return
   key=os.environ.get('GEMINI_API_KEY')
   if not key: self.send_error(503,'Gemini not configured');return
   model=os.environ.get('GEMINI_MODEL','gemini-2.5-flash')
   if not re.fullmatch(r'[a-zA-Z0-9._-]+',model): raise ValueError('model')
   prompt='Answer only from this portfolio content. Do not invent facts. Return JSON with answer and zone (sde, ai, security, analytics, experience, archive or null). Keep answer under 100 words. Portfolio: '+(ROOT/'content.js').read_text()+'\nVisitor question: '+q
   payload={'contents':[{'parts':[{'text':prompt}]}],'generationConfig':{'responseMimeType':'application/json'}}
   req=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',data=json.dumps(payload).encode(),headers={'Content-Type':'application/json','x-goog-api-key':key})
   with urllib.request.urlopen(req,timeout=15) as r: result=json.load(r)
   data=json.loads(result['candidates'][0]['content']['parts'][0]['text']); body=json.dumps({'answer':str(data['answer'])[:1500],'zone':data.get('zone')}).encode()
   self.send_response(200);self.send_header('Content-Type','application/json');self.send_header('Content-Length',str(len(body)));self.end_headers();self.wfile.write(body)
  except Exception: self.send_error(502,'Guide service unavailable')
if __name__=='__main__': ThreadingHTTPServer(('127.0.0.1',8000),Handler).serve_forever()
