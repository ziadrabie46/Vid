const S=[0,3.1,9.5,16.35,19.6],END=24.2;
const sc=[
t=>{turf();const f=Math.sin(t*2.1)*.04;c.save();c.translate(540,1130);c.rotate(f);const w=1+.02*t;jersey(-L(0,26,eo(p(t,1.35,.4))),0,1.35*w,-1);jersey(L(0,26,eo(p(t,1.35,.4))),0,1.35*w,1);c.restore();
 T('لاعبك ممكن يكون عنده',540,390,88,W,{max:900});T('شخصيتين!',540,600,220,Y,{max:900,s:1+.03*Math.sin(Math.min(t,1)*3)});if(t>2.36){const k=bk(p(t,2.36,.3));lab('انتبهت لها؟',540,1130,k*1.25,W,96)}},
t=>{turf();badge();T('eFootball 2027',540,385,104,W,{ltr:1,s:pop(t,.1)});if(t>2.2)T('أسلوب اللاعب صار اثنين',540,510,76,Y,{max:900,a:p(t,2.2,.2)});
 const d=io(p(t,3.1,.55)),x=L(0,235,d);jersey(540-x,960,L(1.25,.82,d),d>0?-2:0);if(d>0)jersey(540+x,960,L(1.25,.82,d),2);
 const a=bk(p(t,4.15,.3)),b=bk(p(t,5.42,.3));lab('هجوم',760,1350,a*1.2,Y,80);lab('دفاع',320,1350,b*1.2,BL,80);
 T('لما الكرة معك',760,1480,46,W,{a:p(t,4.35,.2),w:700});T('لما تضيع الكرة',320,1480,46,W,{a:p(t,5.6,.2),w:700})},
t=>{turf();badge();const df=t>3.3,u=t-3.3;T(df?'وقت الدفاع':'وقت الهجوم',540,360,120,df?BL:Y,{s:pop(t,df?3.3:0)});T(df?'Front Line Pressure':'Goal Poacher',540,475,70,W,{ltr:1,a:p(t,df?3.75:.75,.2)});pitch();
 const opp=[[.5,.05],[.18,.24],[.4,.2],[.62,.2],[.82,.24],[.3,.42],[.7,.42]];
 opp.forEach(([x,y])=>disc(x,y,{col:'#E9705F',R:27,s:bk(p(t,.1,.3))}));F.forEach(([x,y])=>disc(x,y-(df?0:.05*io(p(t,.4,1.5))),{s:bk(p(t,.1,.3))}));
 if(!df){const r=io(p(t,1.45,.9)),b=io(p(t,1.6,.85));arrow(.5,.3,.51,.17,r,Y,1);disc(L(.5,.51,r),L(.3,.17,r),{col:Y,R:38,t:'9'});ball(L(.5,.55,b),L(.43,.145,b))}
 else{const q=io(p(u,.25,1.1)),z=io(p(u,1.65,.6)),e=io(p(u,2.3,.5));const x=L(L(.51,.42,q),.6,z)-0,y=L(L(.17,.26,q),.26,z);
  const bx=L(L(.4,.62,z),.55,e),by=L(.235,.12+.115,z);c.save();c.globalAlpha=.25+.1*Math.sin(t*8);c.fillStyle=BL;c.beginPath();c.arc(X(x),Yy(y),95,0,7);c.fill();c.restore();disc(x,y,{col:BL,R:38,t:'9'});ball(L(bx,x,e*.3),by);
  if(u>1.7)lab('ضغط!',X(.5),Yy(.62),bk(p(u,1.7,.25)),BL,80)}
 T(df?'يضغط لما تضيع الكرة':'يركض ورا الدفاع',540,1478,72,W,{a:p(t,df?5.0:1.6,.2),max:900})},
t=>{turf();badge();const g=t>1.62;T(g?'شوف الأسلوبين!':'لا تشوف التقييم بس',540,400,110,g?Y:W,{max:900,s:pop(t,g?1.62:.6),a:g?1:p(t,.0,.15)});
 const k=eo(p(t,0,.35));c.save();c.translate(540,960);c.scale(k,k);B(-330,-440,660,900,46,D);c.save();c.globalAlpha=g?.35:1;T('98',-190,-300+20,130,W,{ltr:1});T('CF',190,-290,70,W,{ltr:1});c.restore();jersey(0,-80,.72,0);
 const e=g?1+.05*Math.sin((t-1.62)*9)*Math.exp(-(t-1.62)*2):1;for(const[y,n,l,col]of[[195,'Goal Poacher','هجوم',Y],[325,'Front Line Pressure','دفاع',BL]]){c.save();c.translate(0,y+45);c.scale(e,e);c.globalAlpha=g?1:.35;B(-290,-50,580,104,20,col);T(l,265,18,48,K,{al:'right'});T(n,-265,16,40,K,{ltr:1,al:'left',max:390});c.restore()}c.restore();
 if(!g){c.save();c.strokeStyle=R;c.lineWidth=12;c.beginPath();c.ellipse(350,650,125,82,0,-1.6,-1.6+6.3*eo(p(t,.65,.4)));c.stroke();c.restore()}},
t=>{turf();const n=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];T('كل يوم',540,390,190,Y,{s:t<.2?1:1});T('فيديو عن إيفوتبول',540,530,96,W,{max:900,a:p(t,.35,.15)});
 n.forEach((d,i)=>{const x=i<4?885-i*230:770-(i-4)*230,y=730+Math.floor(i/4)*250,k=.88*bk(p(t,.15+i*.12,.3));if(k<=0)return;c.save();c.translate(x,y);c.scale(k,k);B(-120,-110,240,230,26,D);B(-120,-110,240,72,26,i%2?BL:Y);T(d,0,-58,42,K);c.fillStyle=W;c.beginPath();c.moveTo(-26,-8);c.lineTo(44,38);c.lineTo(-26,84);c.fill();c.restore()});
 if(t>1.3)lab('تابعنا',540,1290,bk(p(t,1.3,.3))*1.1,Y,120);if(t>2.05)T('ولا تفوتك معلومة باكر',540,1470,72,W,{a:p(t,2.05,.2),max:900})}
];
