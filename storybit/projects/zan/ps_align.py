"""Forced alignment with pocketsphinx, phrase by phrase (phrase runs from words.json), rewrites words.json + data.js."""
import json,re,numpy as np,scipy.io.wavfile as wf
from pocketsphinx import Decoder,get_model_path
L=json.load(open('words.json'));sr,x=wf.read('voice16.wav')
mp=get_model_path()
dec=Decoder(hmm=mp+'/en-us/en-us',dict=mp+'/en-us/cmudict-en-us.dict',lm=None,loglevel='ERROR')

for _w,_p in [('bostonians','B AO S T OW N IY AH N Z'),('nasiriyah','N AE S ER IY AH'),('piestewa','P AY S T EY W AH'),('humvee','HH AH M V IY'),('bonifas','B AA N IH F AH S'),('bunyan','B AH N Y AH N'),('guam','G W AA M')]:
    try:dec.add_word(_w,_p,True)
    except Exception:pass
for _a,_b in [('mansa','M AA N S AH'),('musa','M UW S AH'),("musa's",'M UW S AH Z'),('umari','UW M AA R IY'),('al','AE L')]:
    try:dec.add_word(_a,_b,True)
    except Exception:pass
dec.add_word('repaving','R IY P EY V IH NG',True);dec.add_word("rockstar's",'R AA K S T AA R Z',True);dec.add_word('sheeppox','SH IY P P AA K S',True)
NUM={'30':'thirty','2013,':'twenty thirteen','2013':'twenty thirteen','60':'sixty','21':'two point one','2008':'two thousand eight','2008.':'two thousand eight','80':'eighty','$2.1':'two point one','imf':'i m f','imf.':'i m f','1324':'thirteen twenty four','1324,':'thirteen twenty four','al-umari':'al umari','1976':'nineteen seventy six','1976,':'nineteen seventy six','b-52':'b fifty two','b-52s':'b fifty twos','18th':'eighteenth','21st':'twenty first','twenty-seven':'twenty seven','forty-two':'forty two','hundred-foot':'hundred foot','un':'u n','dmz':'d m z','2003':'two thousand three','2003.':'two thousand three','23rd':'twenty third','19':'nineteen','u.s.':'u s','night-vision':'night vision','action-movie':'action movie','25-foot':'twenty five foot','25':'twenty five','15th':'fifteenth','1919':'nineteen nineteen','35':'thirty five','21':'twenty one','150':'one hundred fifty','machine-gun':'machine gun','1,000':'one thousand','1000':'one thousand','3,500':'three thousand five hundred','3500':'three thousand five hundred','60':'sixty','2022':'twenty twenty two','24':'twenty four','90':'ninety','5':'five','6':'six','gta':'g t a','1896,':'eighteen ninety six','1896':'eighteen ninety six','38':'thirty eight'}
def toks(w):
    k=re.sub(r"[^a-z0-9',-]","",w.lower()).strip(",");k=NUM.get(k,k);out=[]
    for p in k.replace('-',' ').split():
        p=p.strip(',');out+=NUM.get(p,NUM.get(p.replace(',',''),p)).split()
    return out
bad=0
for l in L:
    parts=[];own=[]
    for i,w in enumerate(l['w']):
        for p in toks(w['x']):parts.append(p);own.append(i)
    S=None
    for ma,mb in [(0.2,0.25),(0.1,0.4),(0.3,0.15),(0.05,0.6),(0.35,0.5)]:
        a=max(0,l['a']-ma);b=min(len(x)/sr,l['b']+mb);seg=x[int(a*sr):int(b*sr)]
        dec.set_align_text(' '.join(parts));dec.start_utt();dec.process_raw(seg.astype(np.int16).tobytes(),full_utt=True);dec.end_utt()
        try:R=[(re.sub(r'\(\d+\)$','',q.word),q.start_frame/100+a,(q.end_frame+1)/100+a) for q in dec.seg() if q.word not in ('<s>','</s>','<sil>','[NOISE]','(NULL)')]
        except TypeError:continue
        if [q[0] for q in R]==parts:S=R;break
    if S is None:print('FAIL',l['line']);bad+=1;continue
    st={};en={}
    for (wd,t0,t1),i in zip(S,own):st.setdefault(i,t0);en[i]=t1
    old=[w['t'] for w in l['w']]
    for i,w in enumerate(l['w']):w['t']=round(st[i],3);w['e']=round(en[i],3)
    l['a']=l['w'][0]['t'];l['b']=l['w'][-1]['e']
    print(f"{l['line'][:44]:44s} shift "+' '.join(f"{w['t']-o:+.2f}" for w,o in zip(l['w'],old)))
json.dump(L,open('words.json','w'),indent=0)
open('data.js','w').write('const L='+json.dumps(L)+';const END='+str(round(L[-1]['b']+1.6,2))+';')
print('bad',bad)
