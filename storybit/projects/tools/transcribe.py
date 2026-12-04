# Rough transcript of a voice MP3 when no script text was given (pocketsphinx + LM).
# usage: ffmpeg -i voice.mp3 -ac 1 -ar 16000 n16.wav && python3 transcribe.py n16.wav
import sys,wave,numpy as np,pocketsphinx
mp=pocketsphinx.get_model_path()
dec=pocketsphinx.Decoder(hmm=mp+'/en-us/en-us',lm=mp+'/en-us/en-us.lm.bin',dict=mp+'/en-us/cmudict-en-us.dict',loglevel='ERROR')
w=wave.open(sys.argv[1]);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)
fr=160;e=np.array([np.abs(x[i:i+fr].astype(float)).mean() for i in range(0,len(x)-fr,fr)]);sil=e<80
segs=[];st=None;run=0
for i,s in enumerate(sil):
    if not s:
        if st is None:st=i
        run=0
    else:
        run+=1
        if st is not None and run>25:segs.append((st,i-run));st=None
if st is not None:segs.append((st,len(sil)))
for a,b in segs:
    dec.start_utt();dec.process_raw(x[a*fr:(b+5)*fr].tobytes(),full_utt=True);dec.end_utt();h=dec.hyp()
    print(f"{a/100:6.2f}-{b/100:6.2f}",h.hypstr if h else '')
# Then clean the guesses into real sentences in script.txt and confirm with full_align.py (must print N N True).
