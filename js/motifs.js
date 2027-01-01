// What each scene uses in place of falling leaves. Every motif supplies: where its eight objects sit, how they move,
// how one is drawn at rest (body), the shape its footage opens inside (cut), and the small life around it (air).
const MOTIF=(()=>{
const TAU=Math.PI*2,mix=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=x=>x*x*x*(x*(x*6-15)+10),sm=t=>{t=cl(t);return t*t*(3-2*t)},R=(a,b)=>a+Math.random()*(b-a),lazy={};
const pic=u=>{const i=lazy[u]||(lazy[u]=Object.assign(new Image(),{src:u}));return i.complete&&i.naturalWidth?i:null};
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const glows={},glow=k=>glows[k]||(glows[k]=cvs(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.1,`rgba(${k},1)`);r.addColorStop(.24,`rgba(${k},.34)`);r.addColorStop(1,`rgba(${k},0)`);g.fillStyle=r;g.fillRect(0,0,64,64)}));
const many=(n,f)=>[...Array(n)].map((_,i)=>f({},true,i));

/* Singapore: a drone show. Each project is a small constellation that regroups into a ring to frame its film */
const ART={'between-points':['M50 8A42 42 0 1 1 49.9 8Z','M17 24C40 34 40 66 17 76','M83 24C60 34 60 66 83 76'],
 ysp:['M50 8A42 42 0 1 1 49.9 8Z','M50 8C24 30 24 70 50 92','M50 8C76 30 76 70 50 92','M10 38H90','M10 62H90'],
 sib:['M18 14H82Q92 14 92 24V60Q92 70 82 70H46L26 90V70H18Q8 70 8 60V24Q8 14 18 14Z','M30 34H70','M30 50H58'],
 brainink:['M50 26C38 14 20 14 6 20V78C20 72 38 72 50 84','M50 26C62 14 80 14 94 20V78C80 72 62 72 50 84','M50 26V84'],
 tllc:['M8 22H92V80H8Z','M8 22L50 56 92 22'],
 'behind-every-question':['M50.0 31.0C68.0 22.2 65.1 4.2 50.0 5.0C34.9 4.2 32.0 22.2 50.0 31.0','M56.7 35.8C70.6 50.3 86.8 41.9 81.4 27.8C77.5 13.2 59.5 16.0 56.7 35.8','M54.1 43.7C44.7 61.4 57.7 74.2 69.4 64.7C82.1 56.5 73.9 40.2 54.1 43.7','M45.9 43.7C26.1 40.2 17.9 56.5 30.6 64.7C42.3 74.2 55.3 61.4 45.9 43.7','M43.3 35.8C40.5 16.0 22.5 13.2 18.6 27.8C13.2 41.9 29.4 50.3 43.3 35.8','M50 70C51 80 49 88 45 97'],
 'partly-cloudy':['M28 38C14 38 15 23 28 24 30 9 50 7 54 19 66 11 81 24 73 32 76 36 73 38 69 38Z', 'M20 47H80', 'M25 47L32 93H68L75 47', 'M29 68C40 59 57 76 71.500 66'],
 'the-art-of-tea':['M16 46H84C84 70 70 84 50 84 30 84 16 70 16 46Z','M22 92H78','M84 52C98 50 98 68 79 68','M38 36C30 26 46 20 38 8','M58 36C50 26 66 20 58 8']},
 HUE=['247,230,213','239,201,166','150,205,235','255,170,120'];
const plot=id=>{const ps=(ART[id]||ART['the-art-of-tea']).map(d=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);return[p,p.getTotalLength()]}),tot=ps.reduce((a,p)=>a+p[1],0),step=tot/92,out=[];
 for(const[p,l]of ps){const c=Math.max(2,Math.round(l/step));for(let i=0;i<=c;i++){const q=p.getPointAtLength(l*i/c);out.push({x:q.x/100-.5,y:q.y/100-.5})}}
 out.sort((a,b)=>Math.atan2(a.y,a.x)-Math.atan2(b.y,b.x));return out.map((q,i)=>({...q,a:Math.PI*-1+TAU*i/out.length,d:Math.random(),p:R(0,TAU),x0:R(-1.2,1.2),y0:R(1.5,3)}))};
const drones={few:[[16,26,1.15,0],[38,18,1.15,0],[62,24,1.15,0],[85,28,1.12,0]],few2:[[29,17,1.05,0],[72,17,1.05,0],[29,30,1.0,0],[72,30,1.0,0]],size:.84,r:.40,rot:0,cy:0,sway:.5,lift:.8,
 wide:[[50,17,1.02,0],[22,20,1.0,0],[36,28,.92,0],[63.5,27,.98,0],[77,17,.96,0],[90,27,.94,0],[9,31,.92,0],[79.5,39,.80,0]],tall:[[62.5,14.5,.76,0],[13,15.5,.74,0],[37.5,14.5,.72,0],[13,25.5,.74,0],[87,15.5,.72,0],[37.5,25,.72,0],[62.5,25,.74,0],[87,25.5,.72,0]],
 body(g,n,al,E){const m=n.m??={},pts=m.pts??=plot(n.p.id),born=cl((E.age-.3-n.i*.22)/2.4),h=ease(n.h),lamp=glow(HUE[n.i%4]),z=n.s*mix(.086,.07,h);g.globalCompositeOperation='lighter';
  for(const q of pts){const b=ease(cl(born*1.35-q.d*.35)),t=E.clock,rr=.43+.006*Math.sin(t*2+q.p),jx=Math.sin(t*.9+q.p)*.007,jy=Math.cos(t*.7+q.p*2)*.007,x=mix(mix(q.x0,q.x*.86+jx,b),Math.cos(q.a+t*.12*h)*rr,h),y=mix(mix(q.y0,q.y*.86+jy,b),Math.sin(q.a+t*.12*h)*rr,h);
   g.globalAlpha=al*(.25+.75*b)*(.80+.20*Math.sin(t*1.7+q.p));g.drawImage(lamp,n.X+x*n.s-z/2,n.Y+y*n.s-z/2,z,z)}
  g.globalCompositeOperation='source-over';g.globalAlpha=1},
 cut(g,s,k){g.beginPath();g.arc(0,0,s*.4*k,0,TAU);g.fill()},
 air:{list:many(46,(o)=>Object.assign(o,{x:R(0,1),y:R(0,1)**1.4,w:R(12,70),p:R(0,TAU),v:R(.5,1.6),k:Math.random()<.7?1:3})),draw(g,o,E){const y=(.655+o.y*.31)*E.H*(E.small?.84:1),a=Math.sin(E.clock*o.v+o.p);if(a<=0)return;g.globalCompositeOperation='lighter';g.globalAlpha=a*.32;const w=o.w*(1+o.y*1.6),h=5+o.y*7;g.drawImage(glow(HUE[o.k]),o.x*E.W-w/2,y-h/2,w,h);g.globalCompositeOperation='source-over'}},
 hint:'Each group of lights holds a project. Rest on one to look inside, click to step in.¦每一组灯光里都藏着一个项目。停在上面看看，再点击走进去。',hold:'Hold the lights still¦让灯光停下',icon:'M12 2.5V6M12 18V21.5M2.5 12H6M18 12H21.500M12 9A3 3 0 1 1 11.9 9ZM5.500 5.500L7.500 7.500M16.500 16.500L18.500 18.500M18.500 5.500L16.500 7.500M7.500 16.500L5.500 18.500'};

/* Rain: large drops on the glass, each holding the city upside down, as real drops do */
const dropPath=(g,s,o,k=1)=>{const w=s*.40*k,t=-s*(.40+.07*(1-o))*k,b=s*.40*k,f=mix(.72,1,o);g.beginPath();g.moveTo(0,t);g.bezierCurveTo(w*.56*f,t,w,-w*.62*o-w*.1,w,w*.06);g.bezierCurveTo(w,b*.62,w*.56,b,0,b);g.bezierCurveTo(-w*.56,b,-w*1.02,b*.60,-w*1.01,w*.04);g.bezierCurveTo(-w,-w*.62*o-w*.1,-w*.56*f,t,0,t);g.closePath()};
const bead=(seed,city)=>cvs(420,420,g=>{const s=400,o=.45+.5*seed;g.translate(210,206);g.save();dropPath(g,s,o);g.clip();
 g.save();g.scale(-1,-1);const w=s*1.5,h=w*.571;g.filter='blur(2px) saturate(1.05)';g.drawImage(city,-w*(.36+.28*seed),-h*.60,w,h);g.filter='none';g.restore();
 let r=g.createRadialGradient(0,s*.03,s*.17,0,0,s*.44);r.addColorStop(0,'rgba(13,31,38,0)');r.addColorStop(.62,'rgba(13,31,38,.22)');r.addColorStop(1,'rgba(8,20,26,.88)');g.fillStyle=r;g.fillRect(-s,-s,2*s,2*s);
 r=g.createRadialGradient(0,s*.33,0,0,s*.30,s*.26);r.addColorStop(0,'rgba(255,240,218,.62)');r.addColorStop(1,'rgba(255,240,218,0)');g.fillStyle=r;g.fillRect(-s,-s,2*s,2*s);g.restore()}),
 gloss=seed=>cvs(420,420,g=>{const s=400,o=.45+.5*seed;g.translate(210,206);dropPath(g,s,o);g.save();g.clip();g.lineWidth=16;g.strokeStyle='rgba(8,20,26,.55)';g.filter='blur(6px)';g.stroke();g.lineWidth=5;g.strokeStyle='rgba(255,246,232,.55)';g.filter='blur(2px)';dropPath(g,s,o,.965);g.stroke();
 g.filter='blur(3px)';g.fillStyle='rgba(255,255,255,.88)';g.beginPath();g.ellipse(-s*.19,-s*.20,s*.036,s*.085,.62,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(s*.20,s*.21,s*.022,s*.06,.75,0,TAU);g.fill();g.restore()});
const rain={few:[[21,28,1.22,0],[41,46,1.0,0],[62,30,1.3,0],[83,44,1.08,0]],few2:[[30,21,1.15,0],[72,27,1.05,0],[28,46,1.0,0],[70,53,1.15,0]],size:.80,r:.34,rot:0,cy:0,sway:.06,lift:.5,
 wide:[[50,21,1.0,0],[22,27,1.12,0],[37,44,.82,0],[64.5,38,1.16,0],[78,20,.86,0],[90,47,1.0,0],[10.5,54,.86,0],[51,57,.74,0]],tall:[[50,18,1.0,0],[19,24,1.08,0],[81,22,.9,0],[34,37,.88,0],[69,40,1.08,0],[14,49,.8,0],[47,53,.8,0],[86,53,.84,0]],
 body(g,n,al,E){const m=n.m??={},city=pic('img/elsewhere-s.jpg'),sd=(n.i*.37+.12)%1;m.o=.45+.5*sd;if(!city)return;m.b??=bead(sd,city);m.g??=gloss(sd);
  const d=n.s*1.05,wy=(n.i*83%40+24)/100*E.H*.5,x=n.X,t=g.createLinearGradient(0,n.Y-wy,0,n.Y);t.addColorStop(0,'rgba(214,232,238,0)');t.addColorStop(1,'rgba(214,232,238,.15)');
  g.globalAlpha=al*(1-n.h);g.fillStyle=t;g.beginPath();g.moveTo(x-n.s*.05,n.Y-wy);g.bezierCurveTo(x+n.s*.02,n.Y-wy*.6,x-n.s*.12,n.Y-wy*.3,x-n.s*.17,n.Y);g.lineTo(x+n.s*.17,n.Y);g.bezierCurveTo(x+n.s*.10,n.Y-wy*.3,x+n.s*.09,n.Y-wy*.6,x+n.s*.05,n.Y-wy);g.fill();
  g.globalAlpha=al;const k=d*1.2;g.drawImage(m.c??=cvs(504,504,q=>{q.shadowColor='rgba(5,14,18,.5)';q.shadowBlur=28;q.shadowOffsetY=14;q.drawImage(m.b,42,42);q.shadowColor='transparent';q.drawImage(m.g,42,42)}),x-k/2,n.Y-k/2,k,k);g.globalAlpha=1},
 cut(g,s,k,n){dropPath(g,s,n.m?.o??.7,k);g.fill()},
 front(g,n,al){const d=n.s*1.05;if(!n.m?.g)return;g.globalAlpha=al;g.drawImage(n.m.g,n.X-d/2,n.Y-d/2,d,d);g.globalAlpha=1},
 air:{list:many(30,(o,_,i)=>Object.assign(o,{x:R(0,1),y:R(-.2,1),s:i<22?R(4,9):R(10,17),v:0,w:R(0,3),p:R(0,TAU),l:0})),draw(g,o,E){if(!E.held){o.w-=E.dt;if(o.w<0){o.go=!o.go;o.w=o.go?R(.3,1.5):R(.8,4.5)}o.v=mix(o.v,o.go?R(.10,.24):.002,Math.min(1,E.dt*4));o.y+=o.v*E.dt*(.5+o.s/12);o.l=mix(o.l,o.v*2.4,Math.min(1,E.dt*1.2));if(o.y>1.08){o.y=-.05;o.x=R(0,1);o.l=0}}
  const x=(o.x+Math.sin(o.y*16+o.p)*.0025)*E.W,y=o.y*E.H,l=o.l*E.H,t=g.createLinearGradient(0,y-l,0,y);t.addColorStop(0,'rgba(214,232,238,0)');t.addColorStop(1,'rgba(214,232,238,.28)');g.globalAlpha=1;g.strokeStyle=t;g.lineWidth=o.s*.45;g.lineCap='round';if(l>3){g.beginPath();g.moveTo(x,y-l);g.lineTo(x,y);g.stroke()}
  const sp=lazy.bead||(lazy.bead=pic('img/elsewhere-s.jpg')&&bead(.7,pic('img/elsewhere-s.jpg')));if(sp)g.drawImage(sp,x-o.s,y-o.s*1.15,o.s*2,o.s*2.3)}},
 hint:'Each raindrop holds a project. Rest on one to look inside, click to step in.¦每一滴雨里都藏着一个项目。停在上面看看，再点击走进去。',hold:'Hold the rain still¦让雨停下',icon:'M12 2.5C15.5 7.5 18.5 11 18.5 14.8A6.5 6.5 0 0 1 5.5 14.8C5.5 11 8.5 7.5 12 2.5Z'};

/* Garden: a wishing tree. Paper tags hang from the ginkgo on vermilion cords, each inked with the project's mark */
// The sheet fills .78 x .843 of its picture, a little below centre
const TK=1,TA=1000/1300,sheet=(g,im,s,k=1)=>{const h=s*TK*k*1,w=h*TA;g.drawImage(im,-w/2,-h/2-s*.018*k,w,h)},tagOf=n=>pic(`img/tag-${Math.max(0,['ysp','sib','brainink','tllc',,,,,'between-points','behind-every-question','the-art-of-tea','partly-cloudy'].indexOf(n.p.id))}.webp`);
const rope=(g,im,w,P)=>{const N=26,at=t=>{const u=1-t;return[u*u*P[0]+2*u*t*P[2]+t*t*P[4],u*u*P[1]+2*u*t*P[3]+t*t*P[5]]};let v=0;for(let i=0;i<N;i++){const a=at(i/N),b=at((i+1)/N),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),sl=Math.min(64,l/w*32);if(v+sl>128)v=(v%32);g.save();g.translate(a[0],a[1]);g.rotate(Math.atan2(-dx,dy));g.drawImage(im,0,v,32,sl,-w/2,-.4,w,l+.8);g.restore();v+=sl}};
// a few of the tree's own leaves where each cord disappears into the branches
const sprig=i=>cvs(300,240,g=>{const L=pic('img/leaves.webp');g.filter='sepia(.62) saturate(1.75) hue-rotate(-10deg) brightness(.78)';for(let j=0;j<64;j++){const a=(j*2.399+i),r=4+Math.sqrt(j)*13.5,z=36+((j*7+i*3)%5)*5;g.save();g.translate(150+Math.cos(a)*r*1.25,112+Math.sin(a)*r*.72);g.rotate(a+j);g.drawImage(L,((j+i)%8)*256,0,256,256,-z/2,-z/2,z,z);g.restore()}});
const garden={few:[[22,34,1.08,-2],[41,45,1.0,2],[61,31,1.12,-1],[79,40,1.02,2]],few2:[[28,24,1.05,-2],[72,27,1.05,2],[31,50,.98,2],[72,53,.98,-1]],box:[.84,.10],size:1.13,r:.25,rot:4.5,cy:0,sway:.55,lift:.2,
 wide:[[49,24,.92,1],[20,33,.96,-2],[33.5,24,.86,2],[63.5,33,1.02,-1],[77,22,.88,2],[42.5,53,.84,-1],[27.5,55,.82,2],[82.5,51,.86,-2]],tall:[[50,20,.92,1],[19,24,.92,-2],[81,22,.86,2],[33,40,.86,2],[69,39,.92,-1],[14,55,.78,2],[50,57,.78,-1],[86,55,.78,-2]],
 body(g,n,al,E){const m=n.m??={},T=tagOf(n),C=pic('img/cord.webp'),K=pic('img/tassel.webp'),V=pic('img/leaves.webp');if(!T||!C||!K||!V)return;m.v??=sprig(n.i);
  m.c??=cvs(480,620,q=>{q.translate(240,310);q.shadowColor='rgba(24,18,8,.42)';q.shadowBlur=26;q.shadowOffsetX=-9;q.shadowOffsetY=14;q.scale(1,1);sheet(q,T,430)});
  const h=ease(n.h),s=n.s,top=s*(.4215-.065),len=s*(.78+.20*(n.i*5%4))*(1-.25*h),bob=Math.sin(E.clock*.55+n.ph*1.7)*(1-h),turn=1-.055*(1-Math.cos(bob*1.5));g.globalAlpha=al;g.translate(n.X,n.Y);g.rotate(n.r);
  // silk tassel, tied behind the lower edge and swinging a little late
  const th=s*.40,tw=th*.4;g.save();g.globalAlpha=al*(1-h);g.translate(0,s*.405);g.rotate(Math.sin(E.clock*1.05+n.ph)*.06*(1-h)-n.r*.85);rope(g,C,s*.018,[0,-s*.03,0,0,0,th*.16]);g.drawImage(K,-tw/2,th*.02,tw,th);g.restore();
  // the sheet turns slightly on its cord, so the light on it shifts
  g.save();g.scale(turn,1);const k=s/430;g.drawImage(m.c,-240*k,-310*k,480*k,620*k);if(h<1){const z=.13*bob;m.lit??=cvs(480,620,q=>{q.translate(240,310);const y=q.createLinearGradient(-130,0,130,0);y.addColorStop(0,'rgba(30,22,10,.9)');y.addColorStop(.5,'rgba(120,90,50,0)');y.addColorStop(1,'rgba(255,226,160,.9)');q.fillStyle=y;q.fillRect(-240,-310,480,620);q.globalCompositeOperation='destination-in';sheet(q,T,430)});g.globalAlpha=al*Math.abs(z)*1.7;if(z<0)g.scale(-1,1);g.drawImage(m.lit,-240*k,-310*k,480*k,620*k)}g.restore();
  // cord through the hole, tied off with a small knot
  const y0=-top-len;rope(g,C,s*.021,[Math.sin(n.i*2)*s*.05,y0,s*.035,-top-len*.5,0,-top+s*.012]);g.save();g.translate(0,-top-s*.030);g.drawImage(K,62,28,56,68,-s*.027,-s*.034,s*.054,s*.062);g.restore();
  g.save();g.translate(Math.sin(n.i*2)*s*.05,y0+s*.03);g.rotate(Math.sin(E.clock*.7+n.i)*.05);g.globalAlpha=al*(1-h*.4);g.drawImage(m.v,-s*.30,-s*.24,s*.60,s*.48);g.restore();g.globalAlpha=1},
 // the film sits inside the sheet, leaving a border of real paper
 cut(g,s,k){const w=s*.505*k,h=s*.70*k;g.beginPath();g.roundRect?g.roundRect(-w/2,-h/2+s*.022*k,w,h,s*.008):g.rect(-w/2,-h/2+s*.022*k,w,h);g.fill()},
 front(g,n,al){const T=tagOf(n);if(!T)return;const s=n.s,w=s*.505,h=s*.70,y=-h/2+s*.022;g.save();g.translate(n.X,n.Y);g.rotate(n.r);g.beginPath();g.rect(-w/2,y,w,h);g.clip();g.globalAlpha=al;g.strokeStyle='rgba(30,20,8,.5)';g.shadowColor='rgba(30,20,8,.6)';g.shadowBlur=s*.05;g.lineWidth=s*.006;g.strokeRect(-w/2,y,w,h);g.shadowColor='transparent';const t=g.createLinearGradient(w/2,y,-w/2,y+h);t.addColorStop(0,'rgba(255,224,160,.22)');t.addColorStop(.5,'rgba(255,224,160,0)');t.addColorStop(1,'rgba(20,16,10,.20)');g.fillStyle=t;g.fillRect(-w/2,y,w,h);g.restore();g.globalAlpha=1},
 air:{list:many(34,o=>Object.assign(o,{x:R(0,1),y:R(0,1),s:R(5,15),v:R(.006,.018),p:R(0,TAU)})),draw(g,o,E){if(!E.held){o.y-=o.v*E.dt;o.p+=E.dt*.5}if(o.y<-.03){o.y=1.03;o.x=R(0,1)}const x=(o.x+Math.sin(o.p)*.018)*E.W;g.globalCompositeOperation='lighter';g.globalAlpha=.30+.30*Math.sin(o.p*2.3);g.drawImage(glow('255,214,140'),x,o.y*E.H,o.s,o.s);g.globalCompositeOperation='source-over'}},
 hint:'Each wish tag on the tree holds a project. Rest on one to look inside, click to step in.¦树上的每一张许愿签里都藏着一个项目。停在上面看看，再点击走进去。',hold:'Hold the wishes still¦让许愿签停下',icon:'M6.5 7.500H17.500V21.500H6.500ZM12 2V10.500'};

/* Celestial realm: paper sky lanterns */
const lan=(g,s,k=1,al=1)=>{const L=pic('img/lantern.webp');if(!L)return;const h=s*k,w=h*.818;g.drawImage(L,-w/2,-h/2,w,h)};
const sky={few:[[18,30,1.2,-4],[39,46,1.0,4],[60,27,1.26,-3],[82,42,1.1,4]],few2:[[29,22,1.12,-4],[72,28,1.02,4],[28,48,.95,4],[70,52,1.08,-3]],box:[.86,.18],size:.98,r:.30,rot:3.5,cy:0,sway:1,lift:1.7,
 wide:[[50,19,1.0,3],[21.5,23,1.06,-4],[36,43,.84,5],[64.5,38,1.12,-3],[78,20,.84,4],[90,46,.96,-5],[10,51,.82,4],[50.5,55,.70,-4]],tall:[[50,17,1.0,3],[19,21,1.0,-4],[81,21,.88,4],[33,36,.86,4],[69,38,1.0,-3],[14,48,.78,4],[50,51,.76,-4],[86,51,.8,4]],
 body(g,n,al,E){const a=glow('255,170,88'),z=n.s*2.3,fl=.9+.1*Math.sin(E.clock*3.1+n.i*2)*Math.sin(E.clock*1.3+n.i);g.globalCompositeOperation='lighter';g.globalAlpha=al*.42*fl;g.drawImage(a,n.X-z/2,n.Y-z*.42,z,z);g.globalCompositeOperation='source-over';g.globalAlpha=al;g.save();g.translate(n.X,n.Y);g.rotate(n.r);lan(g,n.s);g.restore();g.globalAlpha=1},
 cut(g,s,k){lan(g,s,k)},
 front(g,n,al){g.save();g.translate(n.X,n.Y);g.rotate(n.r);g.globalCompositeOperation='multiply';g.globalAlpha=.30*al;lan(g,n.s);g.globalCompositeOperation='source-over';g.globalAlpha=.10*al;lan(g,n.s);g.restore();g.globalAlpha=1},
 air:{list:many(24,o=>{const d=Math.random()**1.7;return Object.assign(o,{d,x:R(0,1),y:R(-.05,1.05),s:mix(8,34,d),v:mix(.005,.016,d),p:R(0,TAU)})}),draw(g,o,E){if(!E.held){o.y-=o.v*E.dt;o.p+=E.dt*.35}if(o.y<-.06){o.y=1.05;o.x=R(0,1)}const x=(o.x+Math.sin(o.p)*.012)*E.W,y=o.y*E.H,z=o.s*2.8;g.globalCompositeOperation='lighter';g.globalAlpha=.34;g.drawImage(glow('255,170,88'),x-z/2,y-z*.42,z,z);g.globalCompositeOperation='source-over';g.globalAlpha=mix(.62,.95,o.d);g.save();g.translate(x,y);g.rotate(Math.sin(o.p)*.09);lan(g,o.s);g.restore()}},
 hint:'Each lantern holds a project. Rest on one to look inside, click to step in.¦每一盏天灯里都藏着一个项目。停在上面看看，再点击走进去。',hold:'Hold the lanterns still¦让天灯停下',icon:'M9 21H15L18.5 9C18.5 4.500 15 2.500 12 2.500S5.500 4.500 5.500 9Z'};
return{singapore:drones,rain,garden,celestial:sky}})();
