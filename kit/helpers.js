const c=document.getElementById('c').getContext('2d');
const Y='#FFD21F',R='#F03A2E',W='#F6F7EE',D='#062A1E',G='#0B4A33',G2='#0E5439',K='#08160F';
const cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,d)=>cl((t-a)/d),eo=x=>1-Math.pow(1-x,4),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,bk=x=>x<=0?0:x>=1?1:1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2),L=(a,b,x)=>a+(b-a)*x;
function T(s,x,y,z,col,o={}){c.save();c.globalAlpha*=o.a??1;c.translate(x,y);if(o.r)c.rotate(o.r);const k=o.s??1;c.scale(k,k);
 c.font=`${o.w||900} ${z}px C`;c.direction=o.ltr?'ltr':'rtl';c.textAlign=o.al||'center';c.textBaseline='alphabetic';
 if(o.max){const w=c.measureText(s).width;if(w>o.max)c.scale(o.max/w,o.max/w)}c.fillStyle=col;c.fillText(s,0,0);c.restore()}
function B(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function turf(){c.fillStyle=G;c.fillRect(0,0,1080,1920);c.fillStyle=G2;for(let i=0;i<12;i+=2)c.fillRect(0,i*160,1080,160)}
const PX=120,PY=540,PW=840,PH=800;
const X=v=>PX+v*PW,Yy=v=>PY+v*PH;
function pitch(){B(PX-14,PY-14,PW+28,PH+28,10,D);for(let i=0;i<8;i++){c.fillStyle=i%2?'#0F6141':'#0D573A';c.fillRect(PX,PY+i*100,PW,100)}
 c.strokeStyle='rgba(246,247,238,.55)';c.lineWidth=5;c.strokeRect(PX,PY,PW,PH);c.beginPath();c.moveTo(PX,Yy(.5));c.lineTo(PX+PW,Yy(.5));c.stroke();
 c.beginPath();c.arc(X(.5),Yy(.5),95,0,7);c.stroke();for(const s of[0,1]){c.strokeRect(X(.24),s?Yy(1)-120:PY,PW*.52,120);c.strokeRect(X(.38),s?Yy(1)-46:PY,PW*.24,46)}}
function disc(x,y,o={}){const r=(o.R||31)*(o.s??1);c.save();c.globalAlpha=o.a??1;if(o.ghost){c.setLineDash([10,9]);c.lineWidth=5;c.strokeStyle=o.col||W;c.beginPath();c.arc(X(x),Yy(y),r,0,7);c.stroke()}else{
 c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.arc(X(x),Yy(y)+7,r,0,7);c.fill();c.fillStyle=o.col||W;c.beginPath();c.arc(X(x),Yy(y),r,0,7);c.fill();if(o.t)T(o.t,X(x),Yy(y)+9,25,K,{ltr:1})}c.restore()}
function ball(x,y){c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.arc(X(x),Yy(y)+6,15,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(X(x),Yy(y),15,0,7);c.fill();c.lineWidth=4;c.strokeStyle=K;c.stroke()}
function arrow(x1,y1,x2,y2,k,col,dash){if(k<=0)return;const a=X(x1),b=Yy(y1),e=L(a,X(x2),k),f=L(b,Yy(y2),k),g=Math.atan2(f-b,e-a);c.save();c.strokeStyle=c.fillStyle=col;c.lineWidth=10;if(dash)c.setLineDash([22,16]);
 c.beginPath();c.moveTo(a,b);c.lineTo(e,f);c.stroke();c.setLineDash([]);c.translate(e,f);c.rotate(g);c.beginPath();c.moveTo(26,0);c.lineTo(-14,-22);c.lineTo(-14,22);c.fill();c.restore()}
function tag(s,x,y,k,col){if(k<=0)return;c.save();c.font='900 44px C';const w=c.measureText(s).width+56;let cx=Math.max(PX+w/2,Math.min(PX+PW-w/2,X(x)));c.translate(cx,Yy(y));c.scale(bk(k),bk(k));B(-w/2,-42,w,76,12,col);T(s,0,13,44,col==Y?K:W,{ltr:1});c.restore()}

const BL='#4FA8FF';
function badge(){c.save();B(390,150,300,78,39,D);T('معلومة اليوم',540,204,42,Y);c.restore()}
function jersey(x,y,s,side,num){ // side: -1 left half, 1 right half, 0 both
 c.save();c.translate(x,y);c.scale(s,s);const P=new Path2D('M-75,-230 C-40,-190 40,-190 75,-230 L150,-205 L265,-85 L190,-5 L150,-45 L150,240 L-150,240 L-150,-45 L-190,-5 L-265,-85 L-150,-205 Z');
 for(const h of[-1,1]){if(Math.abs(side)==1&&side!=h)continue;c.save();c.beginPath();c.rect(h<0?-300:0,-300,300,600);c.clip();c.clip(P);c.fillStyle=(Math.abs(side)==2?side>0:h>0)?Y:BL;c.fill(P);c.globalAlpha=.16;c.fillStyle=K;c.fillRect(h>0?85:-115,-300,30,600);c.globalAlpha=1;T(num||'9',0,110,250,K,{ltr:1});c.restore()}
 c.restore()}
function lab(s,x,y,k,col,z=64){if(k<=0)return;c.save();c.font=`900 ${z}px C`;const w=c.measureText(s).width+70;c.translate(x,y);c.scale(k,k);B(-w/2,-z*.95,w,z*1.6,18,col);T(s,0,z*.24,z,K);c.restore()}
const pop=(t,a)=>L(1.3,1,eo(p(t,a,.22)));
const F=[[.5,.95],[.14,.74],[.38,.8],[.62,.8],[.86,.74],[.36,.6],[.64,.6],[.5,.48],[.16,.38],[.84,.38]];

// S (scene starts), END and sc (scene functions) come from the day's scenes.js
function draw(t){let i=S.length-1;while(t<S[i]-1e-6)i--;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;sc[i](t-S[i]);
 for(let j=1;j<S.length;j++){const d=t-S[j];if(Math.abs(d)<.18){const k=(d+.18)/.36;for(let n=0;n<2;n++){const q=cl(k*1.2-n*.1)*2,y0=q<1?1920*(1-q):0,y1=q<1?1920:1920*(2-q);c.fillStyle=n?BL:Y;if(y1>y0)c.fillRect(n?0:540,n?1920-y1:y0,540,y1-y0)}}}}
window.grab=t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.92).slice(23)}
