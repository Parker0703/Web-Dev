import json,re,numpy as np,scipy.io.wavfile as wf
from pocketsphinx import Decoder,get_model_path
exec(open('ps_align.py').read().split("bad=0")[0].split("L=json.load")[0])
sr,x=wf.read('voice16.wav');mp=get_model_path()
dec=Decoder(hmm=mp+'/en-us/en-us',dict=mp+'/en-us/cmudict-en-us.dict',lm=None,loglevel='ERROR')
for a,b in [('okene','OW K EH N EY'),("iceland's",'AY S L AH N D Z'),('temjin','T EH M UW JH IH N'),('genghis','JH EH NG G IH S'),('marmots','M AA R M AH T S'),('outmatched','AW T M AE CH T'),('barghash','B AA R G AE SH'),("zanzibar's",'Z AE N Z AH B AA R Z')]:
    try:dec.add_word(a,b,True)
    except Exception:pass
src=open('ps_align.py').read();NUM=eval(re.search(r"NUM=(\{.*?\})\n",src).group(1))
def toks(w):
    k=re.sub(r"[^a-z0-9',-]","",w.lower()).strip(",");k=NUM.get(k,k);out=[]
    for p in k.replace('-',' ').split():
        p=p.strip(',');out+=NUM.get(p,NUM.get(p.replace(',',''),p)).split()
    return out
lines=[l.strip() for l in open('script.txt') if l.strip()]
parts=[];own=[]
for li,l in enumerate(lines):
    for wi,w in enumerate(l.split()):
        for p in toks(w):parts.append(p);own.append((li,wi))
dec.set_align_text(' '.join(parts));dec.start_utt();dec.process_raw(x.astype(np.int16).tobytes(),full_utt=True);dec.end_utt()
R=[(re.sub(r'\(\d+\)$','',q.word),q.start_frame/100,(q.end_frame+1)/100) for q in dec.seg() if q.word not in ('<s>','</s>','<sil>','[NOISE]','(NULL)')]
print(len(R),len(parts),[q[0] for q in R]==parts)
st={};en={}
for (wd,a,b),o in zip(R,own):st.setdefault(o,a);en[o]=b
L=[]
for li,l in enumerate(lines):
    ws=[{'t':round(st[(li,wi)],3),'e':round(en[(li,wi)],3),'x':w} for wi,w in enumerate(l.split())]
    L.append({'line':l,'a':ws[0]['t'],'b':ws[-1]['e'],'w':ws})
json.dump(L,open('words.json','w'),indent=0)
open('data.js','w').write('const L='+json.dumps(L)+';const END='+str(round(L[-1]['b']+3.4,2))+';')
for l in L:print(f"{l['a']:6.2f} {l['b']:6.2f} {l['line'][:50]}")
