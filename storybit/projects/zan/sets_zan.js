'use strict';
// ===================== Zanzibar, 27 Aug 1896 · the palace waterfront, the House of Wonders clock tower, the British squadron, the throne room =====================
// world: shoreline along x at z=0, town/land z<0, harbour z>0
function plasterTex(){return TX.zPl=TX.zPl||cvTex(512,512,(x,w,h)=>{x.fillStyle='#ece4d4';x.fillRect(0,0,w,h);speck(x,w,h,3000,['rgba(140,120,90,0.18)','rgba(255,255,255,0.25)'],2);for(let i=0;i<26;i++){x.fillStyle=`rgba(120,100,70,${0.04+hash(i)*0.07})`;x.beginPath();x.ellipse(hash(i*3)*w,hash(i*5)*h,20+hash(i*7)*60,40+hash(i*9)*90,0,0,TAU);x.fill();}},{repeat:1});}
function quayTex(){return TX.zQ=TX.zQ||cvTex(512,512,(x,w,h)=>{x.fillStyle='#cdb48a';x.fillRect(0,0,w,h);speck(x,w,h,5000,['rgba(110,90,60,0.3)','rgba(250,240,220,0.3)'],2);},{repeat:1});}
function harbTex(){return TX.zSea=TX.zSea||cvTex(512,512,(x,w,h)=>{x.fillStyle='#2e7a8a';x.fillRect(0,0,w,h);for(let i=0;i<2400;i++){x.fillStyle=`rgba(${hash(i)>0.6?'230,250,250':'10,60,80'},${0.1+hash(i*3)*0.25})`;x.fillRect(hash(i*1.3)*w,hash(i*2.7)*h,8+hash(i*5)*36,2);}},{repeat:1});}
// verandah block: storeys of slim columns + balcony slabs + rails on the front face (+z) and sides
function verandaBlock(g,x,z,w,d,h,fl,o={}){const col='#f2ece0',sh='#d8cfbe',fh=h/fl;BX(g,[x,0,z],[w-1.6,h,d-1.6],o.wall||'#e8dfcc');
  for(let f=0;f<fl;f++){const y=f*fh;BX(g,[x,y+fh-0.25,z],[w,0.3,d],sh);// slab
    const nx=Math.round(w/2.4);for(let i=0;i<=nx;i++){const cx=x-w/2+i*w/nx;G.cyl(g,M4.chain(M4.T(cx,y,z+d/2-0.15),M4.S(0.16,fh-0.25,0.16)),col,{seg:8});if(o.all){G.cyl(g,M4.chain(M4.T(cx,y,z-d/2+0.15),M4.S(0.16,fh-0.25,0.16)),col,{seg:8});}}
    const nz=Math.round(d/2.4);for(let i=0;i<=nz;i++){const cz=z-d/2+i*d/nz;for(const s of [-1,1])G.cyl(g,M4.chain(M4.T(x+s*(w/2-0.15),y,cz),M4.S(0.16,fh-0.25,0.16)),col,{seg:8});}
    if(f>0){BX(g,[x,y+0.9,z+d/2-0.12],[w,0.08,0.1],'#8a5a32');for(let i=0;i<w*2.5;i++)BX(g,[x-w/2+i*0.4,y,z+d/2-0.12],[0.05,0.9,0.05],'#8a5a32');
      for(const s of [-1,1])BX(g,[x+s*(w/2-0.12),y+0.9,z],[0.1,0.08,d],'#8a5a32');}
    // shuttered windows on the inner wall
    for(let i=0;i<nx;i++){const cx=x-w/2+(i+0.5)*w/nx;BX(g,[cx,y+0.5,z+(d-1.6)/2+0.02],[0.9,fh*0.55,0.06],'#3a5a4a');BX(g,[cx,y+0.5+fh*0.55,z+(d-1.6)/2+0.02],[1.0,0.18,0.08],sh);}}
  BX(g,[x,h,z],[w+0.3,0.5,d+0.3],sh);for(let i=0;i<w/1.2;i++)BX(g,[x-w/2+0.3+i*1.2,h+0.5,z+d/2],[0.5,0.5,0.3],sh);}
// Victorian cruiser / gunboat: black hull, white upperworks, buff funnels, two masts
function warship(g,L,o={}){const B=L*0.13,HD=L*0.07;const hull='#1e2024',wht='#ecebe4',buff='#c8a060';
  vLoft(g,[[-L/2,HD*0.25,HD,B*0.38,1],[-L*0.42,0,HD,B*0.48,1],[-L*0.1,0,HD,B*0.5,1],[L*0.25,0,HD,B*0.47,1],[L*0.42,HD*0.15,HD*1.05,B*0.3,1],[L/2,HD*0.5,HD*1.1,B*0.04,1]],hull,3.2,24);
  BX(g,[0,HD,0],[L*0.92,0.25,B*0.92],'#9a8a6a');for(const sd of [-1,1])BX(g,[-L*0.04,HD*0.88,sd*B*0.47],[L*0.8,HD*0.12,0.1],'#ecebe4');BX(g,[-L*0.02,HD,0],[L*0.42,HD*0.55,B*0.6],wht);BX(g,[L*0.08,HD*1.55,0],[L*0.1,HD*0.45,B*0.55],wht);BX(g,[L*0.08,HD*2.0,0],[L*0.12,0.2,B*0.8],'#5a5650');
  const nf=o.funnels||2;for(let i=0;i<nf;i++)G.cyl(g,M4.chain(M4.T(-L*0.04-i*L*0.12,HD*1.5,0),M4.S(B*0.13,HD*1.5,B*0.16)),buff,{seg:14});for(let i=0;i<nf;i++)G.cyl(g,M4.chain(M4.T(-L*0.04-i*L*0.12,HD*2.95,0),M4.S(B*0.135,HD*0.12,B*0.165)),'#1a1a1a',{seg:14});
  for(const [mx,mh] of [[L*0.18,HD*4.2],[-L*0.3,HD*3.8]]){G.cyl(g,M4.chain(M4.T(mx,HD,0),M4.S(0.18*L/60,mh,0.18*L/60)),'#7a6a52',{seg:6});BX(g,[mx,HD+mh*0.78,0],[0.15,0.15,B*0.7],'#7a6a52');BX(g,[mx,HD+mh*0.55,0],[B*0.18,0.5,B*0.18],'#5a4a3a');}
  for(const gx of [L*0.32,-L*0.38]){G.cyl(g,M4.chain(M4.T(gx,HD,0),M4.S(B*0.16,HD*0.4,B*0.16)),'#6a6a64',{seg:14});G.cyl(g,M4.chain(M4.T(gx+(gx>0?1:-1)*B*0.12,HD*1.25,0),M4.RZ(gx>0?-Math.PI/2:Math.PI/2),M4.S(0.18,L*0.07,0.18)),'#2a2a2a',{seg:8});}
  for(const s of [-1,1])for(let i=0;i<4;i++)G.cyl(g,M4.chain(M4.T(-L*0.18+i*L*0.1,HD*0.9,s*B*0.5),M4.RX(s*Math.PI/2),M4.S(0.14,L*0.03,0.14)),'#2a2a2a',{seg:8});
  for(let i=0;i<14;i++)G.sphere(g,M4.chain(M4.T(-L*0.38+i*L*0.055,HD*0.62,B*0.495),M4.S(0.22,0.22,0.05)),'#c8c4b0',{su:6,sv:4});}
function yacht(g,L){const B=L*0.14,HD=L*0.07;vLoft(g,[[-L/2,HD*0.4,HD,B*0.36,1],[-L*0.35,0,HD,B*0.48,1],[L*0.2,0,HD,B*0.48,1],[L*0.42,HD*0.2,HD*1.05,B*0.25,1],[L/2,HD*0.6,HD*1.1,B*0.03,1]],'#f2f0ea',3.2,24);
  BX(g,[0,HD,0],[L*0.4,HD*0.55,B*0.6],'#e8e4d8');G.cyl(g,M4.chain(M4.T(-L*0.02,HD*1.5,0),M4.S(B*0.12,HD*1.4,B*0.14)),'#c8a060',{seg:12});for(const mx of [L*0.22,-L*0.28])G.cyl(g,M4.chain(M4.T(mx,HD,0),M4.S(0.14,HD*3.6,0.14)),'#7a6a52',{seg:6});
  BX(g,[0,HD*0.75,B*0.5],[L*0.85,0.18,0.05],'#c8a040');}
function lightTower(g,x,z,h){for(const sx of [-1,1])for(const sz of [-1,1])G.cyl(g,M4.chain(M4.T(x+sx*1.4,0,z+sz*1.4),M4.RX(-sz*0.04),M4.RZ(sx*0.04),M4.S(0.22,h,0.22)),'#7a5a3a',{seg:6});
  for(let k=1;k<8;k++){const y=k*h/8;for(const s of [-1,1]){BX(g,[x,y,z+s*1.35],[2.8,0.15,0.15],'#6a4a2e');BX(g,[x+s*1.35,y,z],[0.15,0.15,2.8],'#6a4a2e');}}
  BX(g,[x,h,z],[3.6,0.3,3.6],'#6a4a2e');BX(g,[x,h+0.3,z],[2.4,2,2.4],'#f0ece0');G.cyl(g,M4.chain(M4.T(x,h+2.3,z),M4.S(1.6,0.9,1.6)),'#c84a2a',{seg:12,rt:0.1});}
function buildZan(o={}){texInit();const D=[],g=new Geo(),pl=new Geo();
  const q=new Geo();G.plane(q,M4.chain(M4.T(0,0,-60),M4.S(400,1,120)),[1,1,1],{uv:40});D.push({mesh:mesh(q),M:M4.id(),tex:quayTex(),col:[1,1,1],rim:0,spec:0.2});
  BX(g,[0,-1.2,0.5],[400,1.25,1.0],'#a8946e');// sea wall
  const sea=new Geo(),S=700,N=70;const Hs=(x,z)=>Math.sin(x*0.08+z*0.05)*0.25+Math.sin(x*0.15-z*0.11)*0.12;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const xa=-S/2+i*S/N,xb=xa+S/N,za=1+j*S/N,zb=za+S/N;const P=[[xa,za],[xb,za],[xb,zb],[xa,zb]].map(([x,z])=>[[x,-0.8+Hs(x,z),z],[0,1,0],[x*0.05,z*0.05]]);sea.quad(VI,VNI,C('#ffffff'),P[0],P[3],P[2],P[1]);}
  D.push({mesh:mesh(sea),M:M4.id(),tex:harbTex(),col:[1,1,1],spec:2.2,rim:0.1});
  // the palace (Beit al-Hukm) with its harem wing; o.ruin → shattered
  if(!o.ruin){verandaBlock(pl,-14,-14,22,12,14,3);BX(pl,[-14,14.5,-14],[0.25,8,0.25],'#5a4a3a');}
  else{verandaBlock(pl,-19.5,-14,11,12,9.33,2);verandaBlock(pl,-9.5,-14,7,12,4.67,1);const sootG=new Geo();for(let i=0;i<16;i++)BX(sootG,[-24+hash(i*3)*18,1+hash(i*5)*7,-7.9],[1+hash(i*7)*2.5,0.6+hash(i*9)*2,0.05],'#2a2420');D.push({mesh:mesh(sootG),M:M4.id(),col:[1,1,1],rim:0,spec:0.1});
    for(let i=0;i<46;i++)G.sphere(pl,M4.chain(M4.T(-14+(hash(i)-0.5)*26,0.3,-6+(hash(i*3)-0.5)*5),M4.S(0.6+hash(i*5)*1.8,0.4+hash(i*7)*1.2,0.6+hash(i*9)*1.6)),i%3?'#d8cfbe':'#5a4a3a',{su:6,sv:4});
    for(let i=0;i<6;i++)BX(pl,[-5.5+i*0.4,4.67,-8.3],[0.3,1+hash(i*11)*4,0.3],'#e8e2d4');BX(pl,[-14,0,-14],[0.25,22.5,0.25],'#5a4a3a');}
  verandaBlock(pl,-36,-16,16,12,11,2);
  // House of Wonders: four verandah storeys all round + clock tower
  verandaBlock(pl,24,-20,26,20,18,4,{all:1});BX(pl,[24,18.5,-11.2],[5,12,5],'#ece4d4');BX(pl,[24,30.5,-11.2],[5.8,0.6,5.8],'#d8cfbe');G.cyl(pl,M4.chain(M4.T(24,31.1,-11.2),M4.S(2.2,2.2,2.2)),'#d8cfbe',{seg:4,rt:0.1});
  G.cyl(pl,M4.chain(M4.T(24,26,-8.65),M4.RX(Math.PI/2),M4.S(1.9,0.12,1.9)),'#fbf8ee',{seg:28});G.cyl(pl,M4.chain(M4.T(24,26,-8.68),M4.RX(Math.PI/2),M4.S(2.1,0.1,2.1)),'#2a2a2a',{seg:28});
  lightTower(pl,6,-6,20);
  // town houses behind, palms along the front
  for(let i=0;i<18;i++){const x=-70+i*9+hash(i)*3,z=-40-hash(i*3)*20;house(g,x,0,z,6+hash(i*5)*4,6,6+hash(i*7)*8,['#e8dcc4','#dccfb2','#f0e8d8','#d4c4a4'][i%4]);}
  for(let i=0;i<10;i++){const x=-44+i*9+hash(i*13)*3;if(Math.abs(x-6)<3)continue;palm(g,x,0,-3-hash(i*17)*3,7+hash(i*19)*3,i);}
  D.push({mesh:mesh(pl),M:M4.id(),tex:plasterTex(),col:[1,1,1],rim:0.3,spec:0.3});D.push({mesh:mesh(g),M:M4.id(),col:[1,1,1],rim:0.3,spec:0.3});
  // ships: the British squadron offshore (bows +x), the sultan's yacht Glasgow in close
  const SH=o.ships||[[30,170,110,0.7],[-22,225,75,0.55],[72,235,75,0.8],[8,290,60,0.65],[50,320,60,0.6]];
  for(const [x,z,L,yaw] of SH){const s=new Geo();warship(s,L,{funnels:L>90?2:1});D.push({mesh:mesh(s),M:M4.chain(M4.T(x,-1.2,z),M4.RY(yaw)),col:[1,1,1],rim:0.3,spec:0.5});}
  if(o.glasgow!==false){const y=new Geo();yacht(y,64);D.push({mesh:mesh(y),M:M4.chain(M4.T(...(o.gp||[44,20]).slice(0,1),o.sunk?-9.5:-1.1,(o.gp||[44,20])[1]),M4.RY(0.08),M4.RX(o.sunk?0.25:0)),col:[1,1,1],rim:0.3,spec:0.5});}
  return {D,pts:[]};}
// ---------- throne room: arched niches, carved Zanzibar door, carpet, dais + throne, brass lanterns ----------
function rugTex(){return TX.zRug=TX.zRug||cvTex(512,512,(x,w,h)=>{x.fillStyle='#7a1e1e';x.fillRect(0,0,w,h);x.strokeStyle='#d8a848';x.lineWidth=14;x.strokeRect(24,24,w-48,h-48);x.strokeStyle='#1e2a4a';x.lineWidth=10;x.strokeRect(50,50,w-100,h-100);
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){const cx=90+i*66,cy=90+j*66;x.fillStyle=(i+j)%2?'#d8a848':'#1e2a4a';x.beginPath();x.moveTo(cx,cy-22);x.lineTo(cx+22,cy);x.lineTo(cx,cy+22);x.lineTo(cx-22,cy);x.fill();}speck(x,w,h,2000,['rgba(0,0,0,0.15)','rgba(255,220,180,0.1)'],2);},{repeat:0});}
function buildThrone(){texInit();const D=[],g=new Geo(),wl=new Geo();
  const fl=new Geo();G.plane(fl,M4.S(16,1,14),[1,1,1],{uv:6});D.push({mesh:mesh(fl),M:M4.id(),tex:quayTex(),col:[0.95,0.9,0.85],rim:0,spec:0.5});
  const rg=new Geo();G.plane(rg,M4.chain(M4.T(0,0.01,1.5),M4.S(5,1,8)),[1,1,1],{uv:1});D.push({mesh:mesh(rg),M:M4.id(),tex:rugTex(),col:[1,1,1],rim:0,spec:0.1});
  BX(wl,[0,0,-5],[16,7,0.3],'#ece4d4');BX(wl,[-7,0,0],[0.3,7,14],'#e6ddca');BX(wl,[7,0,0],[0.3,7,14],'#e6ddca');D.push({mesh:mesh(wl),M:M4.id(),tex:plasterTex(),col:[1,1,1],rim:0.2,spec:0.2});
  BX(g,[0,7,0],[16,0.3,14],'#5a3a22');for(let x=-7;x<=7;x+=1.2)BX(g,[x,6.75,0],[0.22,0.25,14],'#4a2e1a');
  // arched niches along the back wall + a carved door each side
  for(const nx of [-4.6,4.6]){BX(g,[nx,0,-4.83],[1.6,4.2,0.06],'#5a3a22');BX(g,[nx,0,-4.8],[1.9,4.5,0.04],'#c8a050');G.cyl(g,M4.chain(M4.T(nx,4.2,-4.82),M4.RX(Math.PI/2),M4.S(0.8,0.06,0.8)),'#5a3a22',{seg:18});
    for(let k=0;k<12;k++)G.sphere(g,M4.chain(M4.T(nx+(k%2?-0.4:0.4),0.5+Math.floor(k/2)*0.6,-4.78),M4.S(0.07,0.07,0.05)),'#c8a050',{su:6,sv:4});BX(g,[nx,0,-4.79],[0.06,4.2,0.03],'#2a1a10');}
  // dais + throne
  BX(g,[0,0,-3.4],[4.4,0.3,2.6],'#8a6a3a');BX(g,[0,0.3,-3.6],[3.6,0.25,2.0],'#c8a050');
  BX(g,[0,0.55,-3.7],[1.5,0.55,1.1],'#6a1a1a');BX(g,[0,1.1,-3.7],[1.6,0.2,1.2],'#c8a050');BX(g,[0,1.1,-4.22],[1.6,2.4,0.16],'#c8a050');BX(g,[0,1.3,-4.12],[1.2,1.9,0.06],'#8a1e1e');
  for(const s of [-1,1]){BX(g,[s*0.75,1.1,-3.7],[0.16,0.7,1.1],'#c8a050');G.sphere(g,M4.chain(M4.T(s*0.8,3.6,-4.22),M4.S(0.14,0.14,0.14)),'#e8c060',{su:8,sv:6});}
  G.cyl(g,M4.chain(M4.T(0,3.5,-4.22),M4.S(0.5,0.35,0.12)),'#e8c060',{seg:3});
  // lanterns + windows with light (right wall)
  const lp=new Geo();for(const lx of [-3,3]){G.cyl(g,M4.chain(M4.T(lx,5.2,-1),M4.S(0.03,1.5,0.03)),'#2a2a2a',{seg:4});G.cyl(g,M4.chain(M4.T(lx,4.6,-1),M4.S(0.28,0.6,0.28)),'#b8862a',{seg:8,rt:0.6});G.sphere(lp,M4.chain(M4.T(lx,4.85,-1),M4.S(0.16,0.22,0.16)),'#ffffff',{su:8,sv:6});}
  D.push({mesh:mesh(lp),M:M4.id(),col:[1,1,1],emis:[2.4,1.6,0.6],rim:0,noShadow:1});
  for(const wz of [-2,2]){BX(g,[6.83,1.4,wz],[0.05,2.8,1.4],'#fff8e8');G.cyl(g,M4.chain(M4.T(6.83,4.2,wz),M4.RZ(Math.PI/2),M4.S(0.7,0.05,0.7)),'#fff8e8',{seg:16});BX(g,[6.8,1.3,wz-0.85],[0.1,3,0.3],'#3a5a4a');BX(g,[6.8,1.3,wz+0.85],[0.1,3,0.3],'#3a5a4a');}
  // the portrait frame (portrait painted in 2D) left of the throne
  BX(g,[-2.6,2.2,-4.82],[1.5,1.9,0.08],'#c8a050');BX(g,[-2.6,2.32,-4.78],[1.2,1.6,0.04],'#3a2a20');
  D.push({mesh:mesh(g),M:M4.id(),col:[1,1,1],rim:0.3,spec:0.5});return {D,pts:[[-3,4.8,-1,6,[1.6,1.05,0.5]],[3,4.8,-1,6,[1.6,1.05,0.5]],[6,2.5,0,9,[1.0,0.95,0.85]]]};}
LIGHT5.zanMorn={sunDir:[-0.45,0.62,0.6],sunCol:[1.7,1.45,1.1],sky:[0.6,0.62,0.66],gnd:[0.55,0.46,0.34],fog:[0.86,0.88,0.9],fogD:0.0012,fogH:0,skyTop:[0.24,0.48,0.82],skyHor:[0.88,0.9,0.92],skyBot:[0.6,0.62,0.66],cloud:0.35,stars:0,sunSize:900,sunGlow:[1.0,0.9,0.7],
  post:{bloom:0.25,thr:1.1,sat:1.2,expo:0.85,lift:[0.01,0.01,0.02],gain:[1.04,1.0,0.95],vig:1.1,ink:1.1,inkW:2.4,inkFar:0.85}};
LIGHT5.zanSmoke={sunDir:[-0.45,0.5,0.6],sunCol:[1.6,1.1,0.7],sky:[0.5,0.44,0.42],gnd:[0.45,0.34,0.26],fog:[0.62,0.54,0.5],fogD:0.003,fogH:0,skyTop:[0.3,0.3,0.36],skyHor:[0.8,0.62,0.5],skyBot:[0.5,0.42,0.38],cloud:0.7,stars:0,sunSize:900,sunGlow:[1.2,0.7,0.4],
  post:{bloom:0.35,thr:1.0,sat:1.05,expo:0.9,lift:[0.03,0.015,0.01],gain:[1.08,0.96,0.86],vig:1.25,ink:1.1,inkW:2.4,inkFar:0.85}};
LIGHT5.throne={sunDir:[-1,0.35,-0.1],sunCol:[1.2,1.05,0.85],sky:[0.3,0.26,0.22],gnd:[0.18,0.13,0.1],fog:[0.12,0.1,0.08],fogD:0.01,fogH:0,skyTop:[0.1,0.08,0.06],skyHor:[0.1,0.08,0.06],skyBot:[0.06,0.05,0.04],cloud:0,stars:0,sunSize:3000,sunGlow:[0,0,0],
  post:{bloom:0.5,thr:0.85,sat:1.1,expo:1.35,lift:[0.03,0.02,0.01],gain:[1.08,0.98,0.86],vig:1.25,ink:1.1,inkW:2.4,inkFar:0.85}};
{const _gz=getSet;getSet=function(k){const B={zan:()=>buildZan({}),zanF:()=>buildZan({glasgow:false}),zanRuin:()=>buildZan({ruin:1,sunk:1}),zanSunk:()=>buildZan({sunk:1,gp:[-14,46]}),throne:buildThrone};if(B[k])return SETS[k]||(SETS[k]=B[k]());return _gz(k);};}
PL.push(['z_pal','zan','zanMorn',[2,7,62],[-6,9,-14],46],['z_palC','zan','zanMorn',[-8,4,24],[-14,9,-14],46],['z_fleet','zanF','zanMorn',[-6,4,-4],[18,10,190],46],['z_fleetS','zanSunk','zanSmoke',[-6,4,-4],[18,10,190],46],
 ['z_ship','zan','zanMorn',[14,7,92],[58,9,145],44],['z_clock','zan','zanMorn',[24,24,8],[24,26,-8.6],34],['z_ruin','zanRuin','zanSmoke',[2,7,62],[-6,9,-14],46],['z_ruinC','zanRuin','zanSmoke',[-8,4,24],[-14,7,-14],46],
 ['z_throne','throne','throne',[0,1.7,8],[0,1.7,-2],48],['z_throneC','throne','throne',[0.4,1.5,3.6],[0,1.6,-3.6],42]);
