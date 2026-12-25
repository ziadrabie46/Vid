const S=[0,3.0,7.4,11.3,15.35,19.3,24.8],END=28.6;
const RD={lean:4,k:[14,-4],s:[-14,-28],a:[32,62],b:[-34,-8]},WU={lean:-16,k:[-42,-118],s:[8,2],a:[62,92],b:[-58,-30]},ST={lean:-34,k:[84,88],s:[-4,-10],a:[74,104],b:[-88,-112]};
const jog=t=>{const w=Math.sin(t*9);return{lean:6+2*w,k:[12+20*w,-14+18*w],s:[-12-20*w,-34-18*w],a:[24-26*w,66-26*w],b:[-24+26*w,18+26*w]}};
const mix=(A,Bb,q)=>{const f=(a,b)=>Array.isArray(a)?a.map((v,i)=>L(v,b[i],q)):L(a,b,q);return Object.fromEntries(Object.keys(A).map(k=>[k,f(A[k],Bb[k])]))};
// side-view player facing right; (x,y) is the ground under the hip
function man(x,y,s,P,col=Y,num='9'){c.save();c.translate(x,y);c.scale(s,s);c.lineCap=c.lineJoin='round';const H=-196,r=Math.PI/180;
 const seg=(x0,y0,an,l)=>[x0+Math.sin(an*r)*l,y0+Math.cos(an*r)*l];
 const limb=(x0,y0,[a,b],l,w,c1,c2)=>{const[m,n]=seg(x0,y0,a,l),[u,v]=seg(m,n,b,l);c.lineWidth=w;c.strokeStyle=c2;c.beginPath();c.moveTo(m,n);c.lineTo(u,v);c.stroke();c.strokeStyle=c1;c.beginPath();c.moveTo(x0,y0);c.lineTo(m,n);c.stroke();return[u,v,b]};
 const boot=([u,v,b])=>{const[e,f]=seg(u,v,b+90,30);c.lineWidth=26;c.strokeStyle=K;c.beginPath();c.moveTo(u,v);c.lineTo(e,f);c.stroke()};
 const[sx,sy]=seg(0,H,180-P.lean,128);
 limb(sx,sy,P.b,56,24,'#D9AE0E','#C98F62');boot(limb(0,H,P.s,96,38,'#DCE0D0',W));
 c.strokeStyle=col;c.lineWidth=74;c.beginPath();c.moveTo(0,H-14);c.lineTo(sx,sy+12);c.stroke();
 T(num,sx/2-2,(H+sy)/2+18,58,K,{ltr:1,r:P.lean*r});
 const[hx,hy]=seg(sx,sy,180-P.lean*.7,74);c.fillStyle='#C98F62';c.beginPath();c.arc(hx,hy,36,0,7);c.fill();c.fillStyle='#2A1A12';c.beginPath();c.arc(hx-3,hy-6,37,Math.PI*.95,Math.PI*1.95);c.fill();
 limb(sx,sy+8,P.a,56,24,col,'#C98F62');boot(limb(0,H,P.k,96,40,W,W));c.restore()}
function bl(x,y,r,a=0){c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#fff';c.beginPath();c.arc(0,0,r,0,7);c.fill();c.lineWidth=r*.12;c.strokeStyle=K;c.stroke();c.fillStyle=K;const pg=(px,py,q,o)=>{c.beginPath();for(let i=0;i<5;i++){const g=o+i*1.2566;c.lineTo(px+Math.cos(g)*q,py+Math.sin(g)*q)}c.fill()};pg(0,0,r*.34,-1.57);c.save();c.beginPath();c.arc(0,0,r*.95,0,7);c.clip();for(let i=0;i<5;i++){const g=-1.57+i*1.2566;pg(Math.cos(g)*r*.92,Math.sin(g)*r*.92,r*.3,g+3.14)}c.restore();c.restore()}
function shade(x,y,w,a=.35){c.fillStyle=`rgba(0,0,0,${a})`;c.beginPath();c.ellipse(x,y,w,w*.2,0,0,7);c.fill()}
function trail(pts,col,w=10){c.save();c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.setLineDash([4,26]);c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.restore()}
function stage(f,x=90,y=570,w=900,h=820){c.save();c.beginPath();c.roundRect(x,y,w,h,40);c.clip();c.fillStyle=D;c.fillRect(x,y,w,h);c.fillStyle='#0F6141';c.fillRect(x,1270,w,y+h-1270);c.fillStyle='rgba(246,247,238,.6)';c.fillRect(x,1266,w,7);f();c.restore()}
function goal(x,y,w,h){c.save();c.strokeStyle='rgba(246,247,238,.28)';c.lineWidth=4;c.beginPath();for(let i=0;i<=w;i+=26){c.moveTo(x+i,y-h);c.lineTo(x+i,y)}for(let j=0;j<=h;j+=26){c.moveTo(x,y-j);c.lineTo(x+w,y-j)}c.stroke();c.strokeStyle=W;c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h);c.lineTo(x+w,y-h);c.stroke();c.restore()}
function burst(x,y,q,col){if(q<=0||q>=1)return;c.save();c.strokeStyle=col;c.lineWidth=12*(1-q);c.lineCap='round';for(let i=0;i<10;i++){const g=i*.628;c.beginPath();c.moveTo(x+Math.cos(g)*(50+90*q),y+Math.sin(g)*(50+90*q));c.lineTo(x+Math.cos(g)*(80+140*q),y+Math.sin(g)*(80+140*q));c.stroke()}c.restore()}

const FALL={lean:-62,k:[108,118],s:[34,62],a:[58,84],b:[-112,-150]},SPR=t=>{const w=Math.sin(t*26);return{lean:24,k:[30+44*w,-20+40*w],s:[30-44*w,-60-40*w],a:[20-60*w,100-40*w],b:[20+60*w,100+40*w]}},IDLE={lean:0,k:[5,3],s:[-5,-3],a:[22,40],b:[-20,-6]};
function rays(c1,c2,t){c.fillStyle=c1;c.fillRect(0,0,1080,1920);c.save();c.translate(540,1000);c.rotate(t*.12);c.fillStyle=c2;for(let i=0;i<14;i++){const g=i*Math.PI/7;c.beginPath();c.moveTo(0,0);c.arc(0,0,1500,g,g+Math.PI/14);c.fill()}c.restore()}
// rank card header: big number, skill name
function head(n,name,t,col=Y){B(330,150,420,78,39,D);T('أقوى 5 مهارات (ترتيبنا)',540,203,36,Y,{max:380});
 c.save();c.translate(190,430);c.rotate(-.08);const k=L(2.4,1,eo(p(t,.02,.25)));c.scale(k,k);B(-105,-125,210,210,34,col);T('#'+n,0,38,130,K,{ltr:1});c.restore();
 const m=name.split(' ');m.forEach((w,i)=>T(w,645,395+i*118,112,W,{ltr:1,max:640,a:p(t,.55+i*.12,.12),s:pop(t,.55+i*.12)}))}
function box(f){stage(f,90,620,900,780)}
const cap=(s,t,a,col=W)=>T(s,540,1500,88,col,{a:p(t,a,.12),s:pop(t,a),max:890});
// front-view keeper with eyes that follow (ex,ey)
function keeper(x,y,s,ex,ey,scared,t){c.save();c.translate(x+(scared?5*Math.sin(t*50):0),y);c.scale(s,s);c.lineCap=c.lineJoin='round';
 const ln=(w,col,...q)=>{c.lineWidth=w;c.strokeStyle=col;c.beginPath();q.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.stroke()};
 for(const d of[-1,1]){ln(42,K,[d*30,-150],[d*34,-10]);ln(30,W,[d*34,-6],[d*58,-2]);if(scared)ln(34,BL,[d*62,-300],[d*120,-250],[d*66,-372]);else ln(34,BL,[d*62,-300],[d*118,-215],[d*112,-130]);c.fillStyle=Y;c.beginPath();c.arc(d*(scared?66:112),scared?-380:-122,28,0,7);c.fill()}
 B(-72,-335,144,205,44,BL);T('1',0,-205,96,K,{ltr:1});c.fillStyle='#C98F62';c.beginPath();c.arc(0,-420,72,0,7);c.fill();c.fillStyle='#2A1A12';c.beginPath();c.arc(0,-432,74,Math.PI*1.02,Math.PI*1.98);c.fill();
 const g=Math.atan2(ey-(y-420*s),ex-x);for(const d of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(d*27,-415,22,0,7);c.fill();c.fillStyle=K;c.beginPath();c.arc(d*27+Math.cos(g)*11,-415+Math.sin(g)*11,10,0,7);c.fill()}
 c.fillStyle=K;c.beginPath();c.ellipse(0,-375,scared?17:10,scared?19:8,0,0,7);c.fill();c.restore()}
const sc=[
// hook
t=>{rays('#0B4A33','#0F5E41',t);T('5 مهارات',540,385,215,Y,{max:900});T('تخوّف أي دفاع!',540,530,116,W,{max:900});
 const a=t*4.2;box(()=>{keeper(540,1290,1.12,540+300*Math.cos(a),900+90*Math.sin(a),1,t);shade(540,1296,130,.3);});
 bl(540+330*Math.cos(a),940+110*Math.sin(a),58,t*6);
 if(t>1.95)lab('مين رقم 1؟',540,1480,bk(p(t,1.95,.25))*1.05,Y,110)},
// 5 Edged Crossing
t=>{rays('#0C3F66','#11517F',t);head(5,'Edged Crossing',t,BL);const h=3.45;
 box(()=>{goal(800,1270,230,370);const x=600,hx=x+48,hy=905;const u=p(t,2.0,h-2.0);const f=v=>v<.62?[L(60,560,v/.62),L(1000,700,Math.sin(v/.62*Math.PI/2))]:[L(560,hx,(v-.62)/.38),L(700,hy,Math.pow((v-.62)/.38,2))];
  let[bx,by]=f(u);const j=Math.sin(Math.PI*p(t,h-.35,.7))*55;shade(x,1290,95-j*.5);
  if(t>2.0&&t<h)trail(Array.from({length:22},(_,i)=>f(u*i/21)),W);
  man(x,1275-j,1.0,t<h-.35?IDLE:mix(IDLE,{lean:t<h?-14:22,k:[24,-50],s:[-16,-70],a:[80,130],b:[-70,-40]},p(t,h-.35,.2)));
  if(t>=h){const q=p(t,h,.3);bx=L(hx,930,q);by=L(hy,1130,q);trail([[hx,hy],[bx,by]],Y,14)}
  if(t>1.0||1)bl(bx,by,34,t*7);burst(hx,hy,p(t,h,.35),Y);
  if(t>2.85&&t<h+.5){c.save();c.globalAlpha=p(t,2.85,.12);arrowPx(400,720,400,900,Y);c.restore()}});
 if(t<2.35)cap('عرضية...',t,1.2);else cap('تنزل فجأة!',t,2.75,Y)},
// 4 Acceleration Burst
t=>{rays('#5A3A08','#6E490F',t);head(4,'Acceleration Burst',t);const h=3.12;
 box(()=>{const q=Math.pow(p(t,h,.75),1.7),x=330+900*q,run=t>=h;shade(330+130,1290,90);man(500,1275,1.0,t<h?{lean:10,k:[24,-14],s:[-22,-34],a:[70,100],b:[50,90]}:{lean:-10,k:[24,4],s:[-22,-20],a:[120,170],b:[-120,-165]},BL,'4');
  if(run){c.save();c.strokeStyle='rgba(255,210,31,.75)';c.lineCap='round';for(let i=0;i<7;i++){c.lineWidth=6+i%3*4;const yy=960+i*48;c.beginPath();c.moveTo(Math.max(110,x-420+i%2*60),yy);c.lineTo(x-70,yy);c.stroke()}c.restore()}
  shade(x,1290,95);man(x,1275,1.0,run?SPR(t):IDLE);bl(x+82+(run?26:0),1238,32,run?t*16:0);
  if(!run&&t>1.2)T('z z z',330,850-10*Math.sin(t*4),64,W,{ltr:1,a:p(t,1.2,.2)});if(t>h+.2)T('؟!',500,800,130,W,{s:pop(t,h+.2)})});
 if(t<h)cap('كان واقف...',t,2.1);else cap('وفجأة طار!',t,h,Y)},
// 3 Phenomenal Finishing
t=>{rays('#4A1430','#5E1B3E',t);head(3,'Phenomenal Finishing',t,'#FF8AB5');const h=2.62;
 box(()=>{goal(790,1270,240,400);const x=380,q=io(p(t,2.05,.5)),y=1275-40*Math.sin(Math.PI*p(t,2.05,.9)),P=t<2.05?jog(t):mix(jog(2.05),FALL,q);shade(x,1290,110);
  const cx=x+218,cy=1185;let bx=L(700,cx,p(t,1.2,h-1.2)),by=L(700,cy,Math.pow(p(t,1.2,h-1.2),1.7));const tx=905,ty=925;
  if(t>=h){const f=eo(p(t,h,.45));bx=L(cx,tx,f);by=L(cy,ty,f);trail([[cx,cy],[bx,by]],Y,14)}
  if(t>1.95){c.save();c.globalAlpha=p(t,1.95,.2);c.strokeStyle=R;c.lineWidth=9;for(const r of[30,58]){c.beginPath();c.arc(tx,ty,r,0,7);c.stroke()}c.restore()}
  man(x-30,y,1.0,P);if(t>1.2)bl(bx,by,34,t*6);burst(cx,cy,p(t,h,.3),Y);burst(tx,ty,p(t,h+.4,.35),R)});
 if(t<3.3)cap('يسدد وهو طايح...',t,2.05);else cap('وبدقة!',t,3.35,Y)},
// 2 Phenomenal Pass
t=>{rays('#0B4A4A','#0F5C5C',t);head(2,'Phenomenal Pass',t,'#7CF0C8');const h=2.95;
 box(()=>{const x=290;shade(x,1290,95);shade(560,1290,85);shade(850,1290,85);
  man(560,1275,.95,t<h?{lean:6,k:[22,-10],s:[-20,-30],a:[70,95],b:[50,90]}:{lean:-8,k:[26,8],s:[-22,-14],a:[110,160],b:[-110,-150]},BL,'4');
  man(850,1275,.95,t<h+.4?jog(t):mix(jog(h+.4),{lean:0,k:[20,10],s:[-14,-20],a:[130,165],b:[-130,-165]},p(t,h+.45,.2)),Y,'10');
  c.save();c.translate(x,0);c.scale(-1,1);const w=p(t,h-.35,.3),P=t<h-.35?IDLE:mix(IDLE,{lean:16,k:[-20,-95],s:[8,2],a:[60,90],b:[-50,-20]},t<h?0:eo(p(t,h,.14)));c.restore();
  c.save();c.translate(2*x,0);c.scale(-1,1);man(x,1275,1.0,P,Y,'');c.restore();T('8',x-2,1025,52,K,{ltr:1});
  const f=io(p(t,h,.5)),bx=L(x+66,800,f),by=1238-240*Math.sin(Math.PI*f)-0;if(t>h)trail(Array.from({length:16},(_,i)=>{const v=f*i/15;return[L(x+66,800,v),1238-240*Math.sin(Math.PI*v)]}),Y,14);bl(bx,by,32,t*5);burst(x+66,1238,p(t,h,.3),Y);
  if(t>h+.3)T('؟!',560,800,130,W,{s:pop(t,h+.3)})});
 if(t<h)cap('معطيك ظهره...',t,2.1);else cap('ويمررها صح!',t,h+.05,Y)},
// 1 Blitz Curler, seen from behind the ball
t=>{const g=4.3,G1=t>=g,sh=G1?14*Math.exp(-(t-g)*4)*Math.sin(t*70):0;rays('#5C0F14','#741820',t);c.save();c.translate(sh,-sh*.6);
 if(!G1)head(1,'Blitz Curler',t);else T('جووووول!',540,470,250,Y,{max:920,s:pop(t,g)*(1+.03*Math.sin(t*14))});
 box(()=>{c.save();c.strokeStyle='rgba(246,247,238,.28)';c.lineWidth=4;c.beginPath();for(let i=0;i<=700;i+=35){c.moveTo(190+i,760);c.lineTo(190+i,1180)}for(let j=0;j<=420;j+=35){c.moveTo(190,760+j);c.lineTo(890,760+j)}c.stroke();c.fillStyle='#0F6141';c.fillRect(90,1180,900,240);c.strokeStyle=W;c.lineWidth=18;c.lineCap='round';c.beginPath();c.moveTo(190,1182);c.lineTo(190,760);c.lineTo(890,760);c.lineTo(890,1182);c.stroke();c.restore();
  const u=t<1.72?0:Math.pow(p(t,1.72,g-1.72),.9),bz=v=>{const a=1-v;return[a*a*a*540+3*a*a*v*1230+3*a*v*v*1090+v*v*v*255,a*a*a*1330+3*a*a*v*1250+3*a*v*v*690+v*v*v*835]};
  const[bx,by]=bz(u);keeper(540,1200,.72,bx,by,G1,t);if(u>0)trail(Array.from({length:40},(_,i)=>bz(u*i/39)),Y,14);bl(bx,by,L(62,32,u),t*(u>0&&!G1?14:0));burst(bz(1)[0],bz(1)[1],p(t,g,.4),Y);
  if(t>2.9&&!G1)T('؟',665,985,110,W,{s:pop(t,2.9)})});
 if(G1)cap('والحارس يتفرج!',t,g);else if(t>1.72&&t<2.85)cap('تلف وتلف...',t,1.72);else if(t>=2.85)cap('والحارس يتفرج...',t,2.85);
 if(G1)for(let i=0;i<46;i++){const a=i*2.4,v=300+i*37%620,d=t-g,x=540+Math.cos(a)*v*d*1.3,y=700+Math.sin(a)*v*d-260*d+700*d*d;c.save();c.translate(x,y);c.rotate(a+d*6);c.fillStyle=[Y,BL,W,'#FF8AB5'][i%4];c.fillRect(-14,-8,28,16);c.restore()}
 c.restore()},
// question
t=>{rays('#0B4A33','#0F5E41',t);T('مين رقم 1 عندك؟',540,400,140,Y,{max:900,s:pop(t,.02)});
 [['1','Blitz Curler',Y],['2','Phenomenal Pass','#7CF0C8'],['3','Phenomenal Finishing','#FF8AB5'],['4','Acceleration Burst',Y],['5','Edged Crossing',BL]].forEach(([n,s,col],i)=>{const q=eo(p(t,.12+i*.14,.3));if(q<=0)return;c.save();c.translate((1-q)*900*(i%2?1:-1),500+i*142);B(90,0,900,122,26,D);B(90,0,122,122,26,col);T(n,151,86,76,K,{ltr:1});T(s,250,82,64,W,{ltr:1,al:'left',max:700});c.restore()});
 if(t>1.55)lab('اكتبها في التعليقات',540,1330,bk(p(t,1.55,.25)),W,72);if(t>2.45)lab('تابعنا',540,1480,bk(p(t,2.45,.25)),Y,96)}
];
function arrowPx(x1,y1,x2,y2,col){c.strokeStyle=c.fillStyle=col;c.lineWidth=18;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.beginPath();c.moveTo(x2-46,y2-6);c.lineTo(x2+46,y2-6);c.lineTo(x2,y2+56);c.fill()}
