import sys,os
from PIL import Image,ImageDraw,ImageFont
d,out=sys.argv[1],sys.argv[2];start=int(sys.argv[3]) if len(sys.argv)>3 else 1
fs=sorted(os.listdir(d),key=lambda f:float(f[:-4]))
f=ImageFont.truetype('/root/.fonts/'+[x for x in os.listdir('/root/.fonts') if x.endswith(('otf','ttf'))][0],40)
for p in range(0,len(fs),10):
  grp=fs[p:p+10];rows=(len(grp)+4)//5;s=Image.new('RGB',(5*300+60,rows*533+20),'#111');dr=ImageDraw.Draw(s)
  for i,fn in enumerate(grp):
    x,y=10+(i%5)*310,10+(i//5)*543;s.paste(Image.open(os.path.join(d,fn)).resize((300,533)),(x,y));n=start+p+i;dr.rectangle([x,y+473,x+60,y+523],fill='#e8342a');dr.text((x+8,y+476),str(n),fill='white',font=f)
  s.save(f'{out}_{p//10+1}.jpg',quality=88)
