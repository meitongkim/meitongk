// The stage, in two independent flat layers: leaves for Shenzhen, and the objects in motifs.js for the other scenes. Photographs are only ever moved, turned and scaled evenly: no mesh, no perspective, no warping.
const LV=(()=>{
const A=$('atm'),C=$('lv'),ax=A.getContext('2d'),cx=C.getContext('2d'),off=document.createElement('canvas'),ox=off.getContext('2d');
const img=u=>{const i=new Image();i.src=u;return i},sheet=img('img/leaves.webp'),leaf=img('img/leaf.webp'),mask=img('img/leaf-mask.webp'),ok=i=>i.complete&&i.naturalWidth;
const ease=x=>x*x*x*(x*(x*6-15)+10),mix=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),R=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
let W=0,H=0,dpr=1,small=false,run=false,raf=0,last=0,held=false,open=false,act=null,wind=0,aim=0,gust=0,quiet=false,clock=0;
addEventListener('pointermove',e=>{if(e.pointerType!=='touch')aim=(e.clientX/innerWidth-.5)*-2},{passive:true});

/* Scene motif, or none for the leaves */
const M=()=>MOTIF[sc.id],E={age:0,clock:0,dt:0};
/* Layer 1: atmosphere. depth 0 is far and soft, 1 is near */
const spawn=(o,start)=>{const lens=o.lens,d=lens?1.6:Math.random()**1.5;Object.assign(o,{d,v:Math.floor(R(0,8)),flip:Math.random()<.5?-1:1,x:R(-.05,1.05),y:start?R(-.1,1.05):R(-.35,-.12),s:lens?R(230,330):mix(16,66,d),fall:(lens?R(.10,.13):mix(.022,.062,d))*R(.8,1.25),amp:mix(.008,.03,d)*R(.7,1.4),w:R(.55,1.05),p:R(0,TAU),a:R(-.9,.9),spin:R(-.10,.10),wob:R(.16,.36),drift:R(-.010,.004)-.006*d});return o};
const air=[...Array(30)].map((_,i)=>spawn({lens:false},true));
const atmos=dt=>{ax.setTransform(dpr,0,0,dpr,0,0);ax.clearRect(0,0,W,H);const m=M();if(m){const l=m.air.list,c=small?Math.ceil(l.length*.55):l.length;for(let i=0;i<c;i++)m.air.draw(ax,l[i],E);ax.globalAlpha=1;if(small){const f=ax.createLinearGradient(0,H*.70,0,H*.82);f.addColorStop(0,'#0000');f.addColorStop(1,'#000');ax.globalCompositeOperation='destination-out';ax.fillStyle=f;ax.fillRect(0,H*.70,W,H)}ax.globalCompositeOperation='source-over';return}
 const n=small?18:30;if(!ok(sheet))return;
 for(let i=0;i<n;i++){const o=air[small&&i>16?i+11:i];
  // gravity with drag: the leaf slows at the end of each swing and drops through the middle
  const c=Math.cos(o.p),sp=o.fall*(.72+.5*c*c);if(!held){o.p+=o.w*dt;o.y+=sp*dt;o.x+=(o.drift+(wind*.012+gust*.02)*(.3+o.d))*dt;o.a+=o.spin*dt}
  if(o.y>1.16||o.x<-.25||o.x>1.25)spawn(o,false);
  const s=o.s*(small?.8:1),x=(o.x+Math.sin(o.p)*o.amp)*W,y=o.y*H,r=o.a+Math.sin(o.p-.5)*o.wob,row=o.lens?2:o.d<.38?1:0,vx=c*o.amp*o.w*W,vy=sp*H,dr=(b,al)=>{ax.globalAlpha=al;ax.save();ax.translate(x-vx*b,y-vy*b);ax.rotate(r);ax.scale(o.flip,1);ax.drawImage(sheet,o.v*256,row*256,256,256,-s*.615,-s*.615,s*1.23,s*1.23);ax.restore()};
  if(row<2&&!held)dr(.022,.20);dr(0,o.lens?.72:1)}
 ax.globalAlpha=1;ax.globalCompositeOperation='source-atop';ax.fillStyle=sc.tint;ax.fillRect(0,0,W,H);ax.globalCompositeOperation='source-over'};

/* Layer 2: project leaves, placed by hand. h = in focus, e = expanded, both 0 to 1 */
const N=FEAT.map((p,i)=>({p,i,h:0,e:0,on:false,ft:0,ph:i*2.4,flip:i%2?-1:1,im:null,X:0,Y:0,s:0,r:0}));
$('lfs').innerHTML=FEAT.map(p=>`<a class="lf${p.lock?` lk" role="link" aria-disabled="true"`:`" data-c="explore" href="#${p.id}"`}><b>${p.name}</b></a>`).join('');const els=[...$('lfs').children];
const load=n=>{if(n.im)return;if(n.p.vid){const v=document.createElement('video');Object.assign(v,{muted:true,loop:true,playsInline:true,preload:'auto',src:n.p.vid,poster:src(n.p)});n.vid=v}n.im=img(src(n.p))};
const wake=(n,on)=>{clearTimeout(n.tm);if(on){n.on=true;load(n);n.vid?.play().catch(()=>{})}else n.tm=setTimeout(()=>n.on=false,200)};
els.forEach((a,i)=>{const n=N[i];a.onpointerenter=e=>e.pointerType!=='touch'&&wake(n,true);a.onpointerleave=()=>wake(n,false);a.onfocus=()=>a.matches(':focus-visible')&&wake(n,true);a.onblur=()=>wake(n,false)});
$('hold').onclick=()=>{held=!held;$('hold').setAttribute('aria-pressed',held)};
const placeM=(n,m)=>{const few=N.length<5&&(small?m.few2:m.few),[x,y,k,a]=few?few[n.i]:(small?m.tall:m.wide)[n.i%8],t=n.t,f=1-ease(n.h),b=(small?Math.min(116,W*.29):cl(W*.118,104,176))*m.size,w=wind*W*.008*m.sway;n.bx=W*x/100;
 n.X=n.bx+(Math.sin(t*.42+n.ph)*W*.011*m.sway+w)*f;n.Y=H*y/100+Math.sin(t*.5+n.ph*1.3)*H*.013*m.lift*f;n.r=(a+Math.sin(t*.42+n.ph-.6)*m.rot)*Math.PI/180*f;n.s=b*k*(1+(m.grow||.7)*(small?.75:1)*ease(n.h));
 const q=n.s*.5;n.X=mix(n.X,cl(n.X,q,W-q),1-f);n.Y=mix(n.Y,Math.max(n.Y,q+66),1-f)};
/* Shenzhen: the projects take turns. Four fall at once; when one lands, the next in line lets go */
const AIR=N.length>6?4:N.length>4?3:Math.min(2,N.length),FALL=30,LANES=[[27,1.12,-16],[56,1.06,20],[40,1.06,14],[67,.98,-22]],NARROW=[[25,1.0,-14],[72,.94,18],[45,1.0,12],[82,.9,-18]];let line=N.map((_,i)=>i),shown='';
line.slice(0,AIR).forEach((i,k)=>Object.assign(N[i],{f:(AIR>3?[.66,.43,.21,.02]:AIR>2?[.60,.32,.04]:[.46,.10])[k],lane:k}));
const air4=()=>line.slice(0,AIR),step=dt=>{if(!open&&!act)for(const i of air4()){const n=N[i];if(!held)n.f+=dt/FALL*(1-ease(n.h));if(n.f>=1&&!n.on){const l=n.lane;n.f=null;line=line.filter(j=>j!==i).concat(i);const q=N[line[AIR-1]];q.f=0;q.lane=l;q.t=Math.random()*9;break}}};
const placeF=n=>{const L4=small?NARROW:LANES,on=n.f!=null,p=on?n.f:.42,[x,k,a]=L4[on?n.lane:1],f=1-ease(n.h),b=small?Math.min(112,W*.28):cl(W*.118,104,176),w=p*TAU*2.1+n.ph,end=small?.60:.70;
 n.X=W*(x/100+Math.sin(w)*(small?.045:.036))+(wind*W*.010+gust*W*.012);n.Y=H*(mix(-.14,end,p)+.012*Math.cos(w*2));n.r=(a+Math.sin(w-.5)*24)*Math.PI/180*(f*.92+.08);n.s=b*k*(1+(small?.55:.75)*ease(n.h));
 n.vis=on?Math.max(cl(p/.05,0,1)*(1-cl((p-.88)/.12,0,1)),ease(n.h)):ease(n.h);const m=n.s*.5;n.X=mix(n.X,cl(n.X,m,W-m),1-f);n.Y=mix(n.Y,Math.max(n.Y,n.s*.36+70),1-f)};
// the list in the corner: in the air, then next to fall
const list=()=>{const el=$('dl');if(!el)return;const k=lang+line.slice(0,AIR+2);if(k===shown)return;shown=k;const nm=p=>lang==='zh'?p.name:p.name.replace(/[\u4e00-\u9fff]{2,}/g,'').trim(),rows=air4().sort((a,b)=>a-b).map(i=>[i,1]).concat(line.slice(AIR,AIR+2).map(i=>[i,0]));
 el.innerHTML=rows.map(([i,on])=>`<li class="${on?'now':''}"><a ${N[i].p.lock?`class="lk" role="link" aria-disabled="true"`:`href="#${N[i].p.id}"`} data-i="${i}"><span>0${i+1}</span><b>${nm(N[i].p)}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15.5C9.5 13.5 5 13.5 1.5 11 2 6 6 2.3 11 2.2L12 7.500 13 2.2C18 2.3 22 6 22.5 11 19 13.5 14.5 13.5 12 15.5Z"/><path d="M12 15.5c0 3 .4 5 2 7"/></svg><i class="sr">${on?T('in the air','正在飘落'):T('next to fall','即将落下')}</i></a></li>`).join('');
 el.querySelectorAll('.now a').forEach(a=>{const n=N[a.dataset.i];a.onpointerenter=e=>e.pointerType!=='touch'&&wake(n,true);a.onpointerleave=()=>wake(n,false);a.onfocus=()=>a.matches(':focus-visible')&&wake(n,true);a.onblur=()=>wake(n,false)})};
// each project keeps its own autumn colour
const HUES=['none','sepia(.35) saturate(1.5) hue-rotate(-14deg)','saturate(.92) hue-rotate(12deg) brightness(.94)','sepia(.55) saturate(1.9) hue-rotate(-24deg) brightness(.94)'],tint=[];
const leafOf=n=>{const h=HUES[n.i%4];if(h==='none')return leaf;return tint[n.i%4]||(tint[n.i%4]=(()=>{const c=document.createElement('canvas');c.width=600;c.height=450;const g=c.getContext('2d');g.filter=h;g.drawImage(leaf,0,0,600,450);return c})())};
const place=n=>{const mo=M();n.vis=1;if(mo)return placeM(n,mo);return placeF(n)};
const shot=n=>{const T=n.p.cuts.reduce((a,s)=>a+s[0],0),at=u=>{u=(u%T+T)%T;let i=0;while(u>=n.p.cuts[i][0])u-=n.p.cuts[i++][0];const s=n.p.cuts[i],q=u/s[0],z=mix(s[3],s[4],q*q*(3-2*q)),m=.5/z;return[cl(s[1],m,1-m),cl(s[2],m,1-m),z,s[0]-u]},a=at(n.ft),k=cl(1-a[3]/.8,0,1);return[a,k?at(n.ft+a[3]+.001):a,k*k*(3-2*k)]};
const footage=(g,n,x,y,w,h)=>{const v=n.vid&&n.vid.readyState>1?n.vid:null,m=v||(n.im&&ok(n.im)?n.im:null);if(!m)return false;const mw=v?v.videoWidth:m.naturalWidth,mh=v?v.videoHeight:m.naturalHeight,ar=w/h,cw=Math.min(mw,mh*ar),ch=cw/ar,put=([a,b,z],al)=>{const sw=cw/z,sh=ch/z;g.globalAlpha=al;g.drawImage(m,cl(a*mw-sw/2,0,mw-sw),cl(b*mh-sh/2,0,mh-sh),sw,sh,x,y,w,h)};
 if(v)put([.5,.5,1.02],1);else{const[a,b,k]=shot(n);put(a,1);if(k)put(b,k)}g.globalAlpha=1;return true};
const LA=.75; // height over width of the leaf photograph
const pose=(g,n,s,X,Y,r,flip)=>{g.translate(X,Y);g.rotate(r);g.scale(flip,1)};
const leafDraw=(n,al)=>{const m=M();if(m){if(al>0){cx.save();m.body(cx,n,al,E);cx.restore()}return}al*=n.vis;if(!ok(leaf)||al<=0)return;cx.globalAlpha=al;cx.save();pose(cx,n,n.s,n.X,n.Y,n.r,n.flip);cx.shadowColor='rgba(13,31,38,.34)';cx.shadowBlur=(10+18*n.h)*dpr;cx.shadowOffsetY=(8+12*n.h)*dpr;cx.drawImage(leafOf(n),-n.s*.5,-n.s*LA*.36,n.s,n.s*LA);cx.restore();cx.globalAlpha=1};
const insideM=(n,m)=>{const e=ease(n.e),h=n.h;if(h<=.02)return;if(n.e>=1){footage(cx,n,0,0,W,H);return}
 const s=e?Math.exp(mix(Math.log(n.s),Math.log(Math.hypot(W,H)/m.r*.55),e)):n.s,X=mix(n.X,W/2,e),Y=mix(n.Y,H/2,e),b=s*.58,x=Math.max(0,X-b),y=Math.max(0,Y-b),w=Math.min(W,X+b)-x,q=Math.min(H,Y+b)-y;
 ox.setTransform(dpr,0,0,dpr,0,0);ox.globalCompositeOperation='source-over';ox.clearRect(0,0,W,H);if(w<=0||q<=0||!footage(ox,n,x,y,w,q))return;
 ox.globalCompositeOperation='destination-in';ox2c(n,m,s,X,Y,e,h);cx.globalAlpha=cl(h*2.2,0,1);cx.drawImage(off,0,0,W,H);cx.globalAlpha=1;
 if(m.front&&e<.4)m.front(cx,n,cl(h*1.6-.6,0,1)*(1-e/.4));
 if(e>.8){cx.save();cx.globalAlpha=(e-.8)/.2;footage(ox2(),n,0,0,W,H);cx.drawImage(off,0,0,W,H);cx.restore()}};
// the cut is drawn once on its own canvas, so overlapping petals join into one shape
const cutC=document.createElement('canvas'),cc=cutC.getContext('2d');
const ox2c=(n,m,s,X,Y,e,h)=>{if(cutC.width!==off.width||cutC.height!==off.height){cutC.width=off.width;cutC.height=off.height}cc.setTransform(dpr,0,0,dpr,0,0);cc.clearRect(0,0,W,H);cc.save();cc.translate(X,Y);cc.rotate(n.r*(1-e));cc.fillStyle='#000';m.cut(cc,s,mix(.35,1,ease(h)),n);cc.restore();ox.save();ox.setTransform(1,0,0,1,0,0);ox.drawImage(cutC,0,0);ox.restore()};
const inside=n=>{const mo=M();if(mo)return insideM(n,mo);const e=ease(n.e),h=n.h;if(h<=.02||!ok(mask))return;
 const S=Math.max(W/.24,H/.23)*1.05,s=e?Math.exp(mix(Math.log(n.s),Math.log(S),e)):n.s,X=mix(n.X,W/2,e),Y=mix(n.Y,H/2,e),r=n.r*(1-e),px=n.flip>0?mix(.5,.63,e):mix(.5,.63,e),py=mix(.36,.33,e);
 const l=n.flip>0?px-.1:.9-px,t2=n.flip>0?.9-px:px-.1,x=Math.max(0,X-s*l),y=Math.max(0,Y-s*LA*py),w=Math.min(W,X+s*t2)-x,q=Math.min(H,Y+s*LA*(.61-py))-y; // always covers the visible part of the blade
 if(n.e>=1){footage(cx,n,0,0,W,H);return}
 ox.setTransform(dpr,0,0,dpr,0,0);ox.globalCompositeOperation='source-over';ox.clearRect(0,0,W,H);
 const pad=n.s*.04*(1-e);if(!footage(ox,n,x-pad,y-pad,w+2*pad,q+2*pad))return;
 if(e<.5){ox.globalCompositeOperation='soft-light';ox.globalAlpha=.42*(1-e*2);ox.save();pose(ox,n,s,X,Y,r,n.flip);ox.drawImage(leaf,-s*px,-s*LA*py,s,s*LA);ox.restore();ox.globalAlpha=1}
 ox.globalCompositeOperation='destination-in';ox.save();pose(ox,n,s,X,Y,r,n.flip);ox.drawImage(mask,-s*px,-s*LA*py,s,s*LA);ox.restore();
 if(h<1){const bx=X,by=Y+s*LA*.27,rr=s*.95*ease(h),g=ox.createRadialGradient(bx,by,rr*.55,bx,by,Math.max(1,rr));g.addColorStop(0,'#000');g.addColorStop(1,'#0000');ox.fillStyle=g;ox.fillRect(0,0,W,H)}
 cx.drawImage(off,0,0,W,H);if(e>.82){cx.save();cx.globalAlpha=(e-.82)/.18;footage(ox2(),n,0,0,W,H);cx.drawImage(off,0,0,W,H);cx.restore()}};
const ox2=()=>{ox.setTransform(dpr,0,0,dpr,0,0);ox.globalCompositeOperation='source-over';ox.clearRect(0,0,W,H);return ox};
const size=()=>{const w=C.clientWidth,h=C.clientHeight,d=Math.min(1.75,devicePixelRatio||1);if(!w||w===W&&h===H&&d===dpr)return;W=w;H=h;dpr=d;small=W<=760;for(const c of[A,C,off]){c.width=W*d;c.height=H*d}};
const frame=now=>{if(!run)return;raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;size();if(!W)return;clock+=dt;Object.assign(E,{W,H,dpr,small,held,dt,clock,age:E.age+dt});wind+=(aim-wind)*Math.min(1,dt*.9);gust=Math.max(0,Math.sin(clock*.21)*Math.sin(clock*.083+1))*-1.4;
 const dim=quiet?0:cl(1-scrollY/260,0,1);
 if(act){if(open){if(act.h>.55)act.e=Math.min(1,act.e+dt/1.05);if(act.e>=1&&done){const d=done;done=null;setTimeout(d,90)}}else{act.e=Math.max(0,act.e-dt/1.3);if(!act.e){act.on=false;document.body.classList.remove('fly');act=null}}}
 const e=act?ease(act.e):0;A.style.opacity=dim*(1-e);if(dim*(1-e)>.01)atmos(dt);
 cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
 if(!M()&&!quiet){step(dt);list()}for(const n of N){const want=n.on||n===act&&(open||n.e>0);n.h=cl(n.h+(want?dt/(open?.38:.8):-dt/1),0,1);if(n.h>0)n.ft+=dt;else{n.ft=0;if(n.vid&&!n.vid.paused)n.vid.pause()}n.t??=0;if(!held)n.t+=dt*(1-ease(n.h));place(n)}
 const ord=M()?[...N].sort((a,b)=>b.Y-a.Y):N; // higher objects hang in front, so cords pass behind them
 if(e<1){for(const n of ord)if(n!==act&&n.h<=0)leafDraw(n,dim*(1-e));if(!M()){cx.globalCompositeOperation='source-atop';cx.fillStyle=sc.tint;cx.globalAlpha=.6;cx.fillRect(0,0,W,H)}cx.globalAlpha=1;cx.globalCompositeOperation='source-over';for(const n of N)if(n!==act&&n.h>0&&dim){leafDraw(n,dim*(1-e));inside(n)}}
 if(act){leafDraw(act,cl(1-e*3,0,1));inside(act)}
 const bg=document.querySelector('.bg.on');if(bg)bg.style.transform=e?`scale(${1+.35*e})`:'';
 els.forEach((a,i)=>{const n=N[i],bx=M()?.box||[.86,.06],z=n.s*(bx[0]+bx[1]*n.h);a.style.cssText=`width:${z}px;height:${M()?z:z*.82}px;transform:translate(${n.X-z/2}px,${n.Y-(M()?z/2:n.s*.3)}px);pointer-events:${!open&&dim>.6&&n.vis>.3?'auto':'none'};visibility:${n.vis>.02||a===document.activeElement?'visible':'hidden'}`;a.classList.toggle('on',n.h>.3)})};
const start=()=>{if(!run){run=true;last=performance.now();raf=requestAnimationFrame(frame)}},stop=()=>{run=false;cancelAnimationFrame(raf)};
document.addEventListener('visibilitychange',()=>{last=performance.now()});
let done=null;
const api={ok:!still,full:()=>!!act&&act.e>=1,
 // fill the screen with one project's film, then call back
 enter(id,cb){const n=N.find(q=>q.p.id===id);if(!n||!run||open)return false;act=n;wake(n,true);n.on=false;open=true;done=cb;document.body.classList.add('fly','show');return true},ready:Promise.resolve(),motion(){api.ok=!still;document.body.classList.toggle('leafy',!still);if(still)stop()},scene(q){quiet=q;E.age=0;for(const n of N)n.m=null;$('lfs').hidden=q},go(home,p,cut){done=null;document.body.classList.toggle('show',!!p);open=!!p;
 if(!home||still){stop();for(const n of N)n.vid?.pause();if(act){act.e=0;act.h=0;act.on=false;act=null}document.body.classList.remove('fly');return}
 if(p){const n=N.find(q=>q.p===p);if(act&&act!==n){act.e=0;act.on=false}act=n;wake(n,true);n.on=false;if(cut){n.h=1;n.e=.999}document.body.classList.add('fly');}start()}};
document.body.classList.toggle('leafy',!still);return api})();
