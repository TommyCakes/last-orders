// Pixel art by Aleksandr Makarov (IKnowKingRabbit), https://iknowkingrabbit.itch.io/ : guests, furniture, frames and most icons.
// The few icons drawn as rectangle lists further down are our own
const SRC=/*ATLAS*/;
const ATL={},artReady=Promise.all(Object.entries(SRC.png).map(([k,u])=>new Promise(r=>{const i=new Image();i.onload=()=>r(ATL[k]=i);i.onerror=()=>r();i.src=u})));
const GUEST=SRC.g,AT=SRC.i;for(const k of GUEST)AT['@'+k]=1;
// ---- pixel art: every sprite is a list of rectangles, "colour x y w h" in hex on a 16 x 16 grid ----
const C={k:'#1c0f14',w:'#fff3dc',s:'#f0b98e',S:'#b9744a',t:'#8a563a',r:'#d1353f',o:'#ec7f3c',y:'#f7c95c',A:'#c9a870',B:'#93b8da',g:'#7fb455',G:'#3f7d58',b:'#4486c0',n:'#34406b',p:'#8453ab',P:'#e2679a',e:'#a4adb8',E:'#59616f',c:'#c4f0ee',u:'#83502b',l:'#aad06a',m:'#ece6f0',h:'#e0782f',T:'#2f8a8a',d:'#5a3520'};
const ART={};
const ICON={
 bell:'y6221 y5361 y4485 y3991 y2ac2 u7c22 k9431 k8532 k7711',mug:'y3498 w3382 w2421 wb421 w4251 yc613 yd611 yd911 o3b91',lute:'u3866 o4748 y5851 k6922 u9553 uc323 y8641',bone:'w3a33 w5d22 w4983 wa433 wc622 w6864',
 garlic:'w5695 w4784 g7313 g6241 e5761 w6b41 u7031',candle:'w5667 e5d71 o7323 y7411 y7211 E3e91',tools:'r2795 r2787 E5441 E4431 E9421 e2ac1 y7a22',sign:'T1396 T1596 y2491 y2581 yb431 E3121 Ea121 y3711 y8711',
 cushion:'r2696 r2587 r3596 P4631 yb611 y2511 y2b11 yba11',glove:'r3399 r2598 rb543 w4c72 d8841 o4431',shoe:'e3329 ea329 e4a82 e5b61 k4511 kb511 k4811 kb811',wheels:'r3292 r3392 E7446 Ew',stein:'e4498 e3b91 wd511 w4382 w3431 ec613 ed611 p6742',
 mats:'u3499 y4577 r6733 w7821',clock:'u2399 u3277 w4487 k7414 k8821'};
ICON.wheels='r3293 P4251 E7544 E3991 k2a22 kba22 k7a22';ICON.sign='T1476 T7476 y2591 y2791 y9531 y9731 E3141 Ea141 E3231';
const toCells=str=>{const g=Array(256).fill(0);str.replace(/ +(?=[0-9a-f]{1,3}( |$))/g,'').trim().split(' ').forEach(r=>{const [c,...n]=r,[x,y,w,h]=n.map(v=>parseInt(v,16));for(let j=y;j<y+h&&j<16;j++)for(let i=x;i<x+w&&i<16;i++)g[j*16+i]=c});return g};
const tint=(hex,f)=>{const n=parseInt(hex.slice(1),16),q=v=>Math.max(0,Math.min(255,Math.round(f<1?v*f:v+(255-v)*(f-1))));return`rgb(${q(n>>16)},${q(n>>8&255)},${q(n&255)})`};
// light falls from the top left: lit edge, shaded edge, then a one-pixel outline
function stamp(cx,str,ox=0,oy=0,ink='#1c0f14'){const g=Array.isArray(str)?str:toCells(str),at=(x,y)=>x<0||y<0||x>15||y>15?0:g[y*16+x];
 for(let y=-1;y<17;y++)for(let x=-1;x<17;x++){const c=at(x,y);if(!c){if(at(x+1,y)||at(x-1,y)||at(x,y+1)||at(x,y-1)){cx.fillStyle=ink;cx.fillRect(ox+x+1,oy+y+1,1,1)}continue}
  const low=!at(x+1,y)||!at(x,y+1)||x>11,hi=!at(x-1,y)||!at(x,y-1);cx.fillStyle=c==='k'?C.k:low?tint(C[c],.76):hi?tint(C[c],1.25):C[c];cx.fillRect(ox+x+1,oy+y+1,1,1)}}
// one glass, many drinks: liquid, highlight, head
const glass=(l,h,f)=>`w3 4 a 9 ${l}4577 ${h}4517 ${f}3492 ${f}4371 w4c81 wd613 wd6 1 1 e4d71`.replace(/(\w)(\w) (\w) (\w) (\w)(?= )/g,(m,...g)=>g.slice(0,5).join('')).replace('wd6 1 1','wd611');
Object.assign(ICON,{stout:glass('d','u','w'),lager:glass('y','w','w'),cider:glass('o','y','y'),bitter:glass('h','o','w'),twin:'w1487 y2566 w1482 w8687 o9766 w8682',absinthe:'l5383 l6641 g5462 w5381 w5311 e7843 e5c71 l6331',porter:glass('u','h','w'),shine:'e5542 e4696 c5785 w6712 u6431 c5785',
 boot:'u5257 u5894 ub b31 u9a54 k5e91 y7411 y7611'.replace('ub b31','uab31'),shaker:'e5495 e6441 e6331 w6511 w6614 E4491 e5d61',jar:'c3498 w3412 y4775 y5651 E4391 w4811',coals:'E3a a4 r5a41 o8b31 y6b11 r7921 o5811'.replace('E3a a4','E3aa4'),moon:'y6353 y4555 y4a63 y6c62 w5611 y9a41'.replace('y9a41','y9b41'),cloak:'k7221 k8311 p4584 p5493 p3a93 y7511 P5511',
 day:'w33ab r3 3 a 3'.replace('r3 3 a 3','r33a3')+' y5221 y9221 k5821 k8821 kb811 k5b21 r8b21',cup:'y4286 y5862 y7a22 y5c61 u4d82 y2322 yc322 y2421 w5313 o9314',skull:'w4387 w5a62 r5632 r9632 k7911 k8911 k6b11 k8b11 r5522 r9522',chair:'r4585 r5461 r4a81 k4b81 u4c13 ubc13',pillar:'w22c2 e13e1 w4428 e6448 Ea428 e2dc1 E1ee1',busted:'r2674 r2531 u9335 ub842 u4c61',coins:'y2963 y3851 y8a63 y9951 y5563 y6451',undo:'w3712 w4614 w5516 w6418 w7752 wb726 w8c52',wave:'b0a g6'.replace('b0a g6','b09f6')+' c1921 c6921 cb921 c3b21 c9b21 b2831 b7831 bc831 w2911 w7911'});
const cache={};
const sheetOf=(k,mood='')=>cache['~'+k+mood]??=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),n=GUEST.indexOf(k);x.drawImage(ATL.g,n%6*32,(n/6|0)*32,32,32,0,0,32,32);
 // moods are colour: anger flushes red, joy brightens
 if(mood){x.globalCompositeOperation='source-atop';x.fillStyle=mood==='angry'?'rgba(230,30,30,.36)':'rgba(255,226,120,.13)';x.fillRect(0,0,32,32)}return c.toDataURL()})();
const pic=(set,k)=>set===ART?sheetOf(k):cache[k]??=(()=>{const c=document.createElement('canvas'),a=AT[k],x=c.getContext('2d');if(a){c.width=a[2];c.height=a[3];x.drawImage(ATL.i,...a,0,0,a[2],a[3])}else{c.width=c.height=18;stamp(x,ICON[k])}return c.toDataURL()})();
const spr=(k,mood='',id=0)=>`<i class="spr ${mood}" style="background-image:url(${sheetOf(k,mood.split(' ')[0])});animation-delay:-${Math.round((performance.now()+id*617)%2400)}ms"></i>`;
const img=k=>`<img src="${pic(ART,k)}" alt="" draggable="false">`,icon=k=>`<img src="${pic(ICON,k)}" alt="" draggable="false">`;
// ---- the room, painted once a night at one pixel per art pixel, 16 to a cell ----
const Z=16;
// each tavern lays the same boards in its own light
const TILES={arms:'#a98b78',anchor:'#7d93a6',crypt:'#8d7fae'};
const floorTile=(pub,dark)=>cache['floor'+pub+dark]??=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');
 {for(let j=0;j<2;j++)for(let i=0;i<2;i++)x.drawImage(ATL.i,...AT[pub==='crypt'?'cobble':'plank'],i*16,j*16,16,16);x.globalCompositeOperation='multiply';x.fillStyle=TILES[pub]||TILES.arms;x.fillRect(0,0,32,32)}
 if(dark){x.globalCompositeOperation='source-over';x.fillStyle='rgba(20,10,24,.62)';x.fillRect(0,0,32,32)}return c})();
const facing=(s,q)=>{const W=(x,y)=>s.room.wood.some(w=>w.x===q.x+x&&w.y===q.y+y);return W(1,0)?'cl':W(-1,0)?'cr':W(0,1)?'cf':W(0,-1)?'cb':W(1,1)||W(1,-1)?'cl':'cr'};
// up: how many chairs have gone up on the tables at closing time
function paint(cv,s,up=0){const cx=cv.getContext('2d'),R=(c,x,y,w,h)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h)};cv.width=cv.height=7*Z;cx.imageSmoothingEnabled=false;
 const D=(k,x,y)=>cx.drawImage(ATL.i,...AT[k],x,y,AT[k][2],AT[k][3]),f=floorTile(s.pub||'arms');for(let y=0;y<4;y++)for(let x=0;x<4;x++)cx.drawImage(f,x*32,y*32);
 // light pools in the middle of the room
 const g=cx.createRadialGradient(56,56,20,56,56,84);g.addColorStop(0,'rgba(255,210,130,.10)');g.addColorStop(1,'rgba(20,8,24,.38)');cx.fillStyle=g;cx.fillRect(0,0,112,112);
 for(const q of s.room.seats)if(q.sp){const [a,b,c]={fire:['#ffb04a','#a8371c','#73172d'],dark:['#a884e6','#403353','#242234'],juke:['#5dd6c4','#1f6f6b','#143464']}[q.sp],x=q.x*Z,y=q.y*Z;R('#1c0f14',x,y,Z,Z);R(a,x+1,y+1,Z-2,Z-2);R(b,x+2,y+2,Z-4,Z-4);R(c,x+3,y+3,Z-6,1);R(c,x+3,y+3,1,Z-6);for(let k=2;k<14;k+=2){R(a,x+k,y,1,1);R(a,x+k,y+15,1,1)}}
 // dotted links join neighbours
 s.room.seats.forEach((a,i)=>a.nb.forEach(j=>{if(j<i)return;const b=s.room.seats[j],x=(a.x+.5)*Z,y=(a.y+.5)*Z,dx=b.x-a.x,dy=b.y-a.y;for(let k=5;k<12;k+=2)R('#f9c22b',Math.round(x+dx*k)-1,Math.round(y+dy*k)-1,1,1)}));
 const W=(x,y)=>s.room.wood.some(w=>w.x===x&&w.y===y);
 // a table of any shape: lit top edge, and a front with legs where the floor shows under it
 for(const w of s.room.wood){const x=w.x*Z,y=w.y*Z,l=W(w.x-1,w.y),r=W(w.x+1,w.y),u=W(w.x,w.y-1),d=W(w.x,w.y+1);
  R('#060608',x,y,16,16);const X=x+(l?0:1),Y=y+(u?0:1),X2=x+(r?16:15),top=d?16:11;R('#bb7547',X,Y,X2-X,y+top-Y);
  for(let k=(u?1:4);k<top;k+=5)R('#a8653c',X,y+k,X2-X,1);R('#a8653c',x+(w.x*5+w.y*3)%11+3,y+(u?2:5),1,4);if(!u)R('#dba463',X,Y,X2-X,1);if(!l)R('#dba463',X,Y,1,y+top-Y);if(!r)R('#8f5536',X2-1,Y,1,y+top-Y);
  if(!d){R('#71413b',X,y+11,X2-X,4);R('#060608',X+(l?0:2),y+13,X2-X-(l?0:2)-(r?0:2),3);R('rgba(20,8,20,.45)',x,y+16,16,2)}}
 s.room.seats.forEach((q,n)=>{const x=q.x*Z,y=q.y*Z;if(n<up){const w=s.room.wood.find(w=>Math.abs(w.x-q.x)+Math.abs(w.y-q.y)===1);if(w){const a=AT[facing(s,q)];cx.save();cx.translate(x+(w.x-q.x)*11,y+(w.y-q.y)*11-4+16);cx.scale(1,-1);cx.drawImage(ATL.i,...a,0,0,a[2],a[3]);cx.restore();return}}if(q.wet){R('#1c5f8f',x+1,y+10,14,5);R('#285cc4',x+2,y+9,12,6);R('#249fde',x+3,y+10,5,1);R('#a6fcdb',x+9,y+13,4,1)}D(facing(s,q),x,y)});
 for(const o of s.room.obs){const x=o.x*Z,y=o.y*Z;if(o.k==='pillar'){if(s.pub!=='arms'&&s.pub){D(s.pub==='crypt'?'grave':(o.x+o.y)%2?'barrel':'barrel2',x,y);continue}
   R('rgba(20,8,20,.45)',x+1,y+13,15,3);R('#060608',x+1,y,14,15);R('#8b93af',x+2,y+1,12,13);R('#b3b9d1',x+4,y+1,7,13);R('#dae0ea',x+4,y+1,2,13);R('#6d758d',x+12,y+3,2,9);R('#dae0ea',x+2,y+1,12,2);R('#6d758d',x+2,y+3,12,1);R('#b3b9d1',x+2,y+11,12,1);R('#6d758d',x+2,y+12,12,2)}
  else D('busted',x,y)}
 // the glow of the hearth spreads over the boards
 cx.globalCompositeOperation='lighter';for(const q of s.room.seats)if(q.sp==='fire'){const x=q.x*Z+8,y=q.y*Z+8,h=cx.createRadialGradient(x,y,2,x,y,26);h.addColorStop(0,'rgba(255,140,40,.34)');h.addColorStop(1,'rgba(255,120,30,0)');cx.fillStyle=h;cx.fillRect(x-26,y-26,52,52)}cx.globalCompositeOperation='source-over'}
// rows: how much wall this screen can show, so the crowd peers over the bar when space is tight
// the back wall: hearth, bar and the crowd. full: how many onlookers, hop: how high they are jumping
function wall(cv,s,t,full,hop,rows=20){const cx=cv.getContext('2d'),W=112,H=40,D=(k,x,y)=>cx.drawImage(ATL.i,...AT[k],x,y,AT[k][2],AT[k][3]);if(cv.width!==W){cv.width=W;cv.height=H}cx.clearRect(0,0,W,H);
 for(let y=-8;y<24;y+=16)for(let x=0;x<W;x+=16)D('brick',x,y);cx.fillStyle={arms:'rgba(66,36,51,.55)',anchor:'rgba(20,52,100,.55)',crypt:'rgba(45,20,64,.66)'}[s.pub];cx.fillRect(0,0,W,28);cx.fillStyle='#060608';cx.fillRect(0,23,W,1);cx.fillStyle='rgba(20,8,20,.5)';cx.fillRect(0,24,W,16);
 for(const x of[32,64])D('bottles',x,-1);D(s.pub==='arms'?'shelf1':s.pub==='crypt'?'grave':'barrel',96,s.pub==='arms'?-3:10);D('hearth'+(t>>1)%4,0,-6);
 for(let i=0;i<(rows<12?0:Math.min(5,full));i++){const n=(i*3+s.night*5)%16,y=Math.max(0,Math.round(Math.abs(Math.sin(t*.9+i*1.7))*hop))+((t>>2)+i)%5%2;cx.drawImage(ATL.h,n*16,0,16,16,17+i*16,25-Math.min(14,rows-3)-Math.min(y,Math.max(2,rows-16)),16,16)}
 for(let x=16;x<96;x+=16){cx.fillStyle='#060608';cx.fillRect(x,25,16,14);cx.fillStyle='#bb7547';cx.fillRect(x,26,16,5);cx.fillStyle='#dba463';cx.fillRect(x,26,16,1);cx.fillStyle='#71413b';cx.fillRect(x,31,16,7);cx.fillStyle='#4d2b32';cx.fillRect(x+7,32,1,6);cx.fillRect(x+15,32,1,6)}
 cx.fillStyle='#060608';cx.fillRect(16,25,1,14);cx.fillRect(95,25,1,14);cx.fillStyle='rgba(20,8,20,.45)';cx.fillRect(0,39,W,1)}
// big plain signs for the special seats
Object.assign(ICON,{p_fire:'r5595 r4777 o5686 o7331 o6442 y7774 y7b61 w7a32 w8911 u2ec1 r7221',p_dark:'p2654 pa654 p5764 p7551 p6433 k5511 y6711 y9711 p3511 pc511 m7a11 m8a11 p1811 pe811',p_juke:'T6271 T6371 T6217 Tc217 T4943 Ta843 w4911 wa811',
 ale:'y3498 w3382 w2421 wb421 w4251 yc613 yd611 yd911 o3b91',happy:'r3444 r9444 r4683 r5861 r6a41 r7b21 P4511',angry:'r4327 r4c22 r9327 r9c22'});
// the three special seats, drawn as the thing itself: a fireplace, a bat in the dark, a jukebox
C.V='#b99cf2';C.R='#a81c30';
ICON.p_fire='m02g2 w11e1 R143b Rc43b R4481 e1631 ed621 e1a31 eca21 k456a o6762 o5984 o7521 y6a63 y7821 w7b21 u4d81';
ICON.p_dark='V6546 V6311 V9311 V6421 V8421 V1453 Va453 V0321 Ve321 V0422 Ve422 V2721 Vc721 V7a21 k6611 k9611 y6711 y9711 w7911 w8911';
ICON.p_juke='y3229 y5221 y6321 y8321 ya221 yb323 y3b22 y5b22 y7a22 y9922 yb722 yc542 u2d62 m6416 m8415 ma414';
ICON.shoe='w3399 wa3 11 r5521 r5522 r9522 r7722 r5922 r9922';ICON.shoe='w3 3 a a'.replace(/ /g,'')+' r5522 r9522 r7722 r5922 r9922';
ICON.bone='u3479 u2572 o4551 ub4 11 w5933 w8733 w7852 u3d71'.replace(/ (?=11)/,'');ICON.garlic='u2696 u3592 o3692 y3b71 w5711 w8811 g6911 g9711 w4a11 ub b11'.replace(' b11','b11');
ICON.mats='E1cd1 e2bb1 o3951 oa a21 r8932 G5a21 y4821'.replace(' a21','a21')+' w3a71';ICON.bell=ICON.bell;
// coins: takings heap up on the table that earned them
function heap(cv,s){const cx=cv.getContext('2d'),R=(c,x,y,w,h)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h)};if(cv.width!==7*Z)cv.width=cv.height=7*Z;cx.clearRect(0,0,7*Z,7*Z);
 for(let t=0;t<3;t++){const spots=s.room.wood.filter(w=>w.t===t).flatMap((w,i)=>[[2,3],[10,2],[2,9],[10,9],[6,6]].map(([a,b],j)=>({x:w.x*Z+a,y:w.y*Z+b,o:(i*7+j*3)%11}))).sort((a,b)=>a.o-b.o);let n=Math.ceil(s.pile[t]/3);const hs=spots.map(()=>0);
  for(let k=0;n>0&&k<900;k++){const i=k%spots.length,cap=3+(k/spots.length|0);if(hs[i]>=5||k>=spots.length*8)continue;if((k*5+i)%3===0&&k<spots.length*2)continue;hs[i]++;n--}
  spots.map((p,i)=>({...p,h:hs[i]})).sort((a,b)=>a.y-b.y).forEach(p=>{for(let h=0;h<p.h;h++){const y=p.y-h*2+2;R('#1c0f14',p.x-1,y-1,7,4);R('#c98a35',p.x,y+1,5,1);R('#f7c95c',p.x,y,5,1);R('#ffe6a3',p.x+1,y,2,1)}})}}
Object.assign(ICON,{'sign': 'u13e9 d14e1 w3543 w8534 w4932 y4511 r9511 k4631 k9621 k9721 u3c23 ubc23', 'shaker': 'c6225 u6141 c5762 G4883 G3aa4 l5921 l8b21 c4811', 'wheels': 'r4485 r5361 P5441 E4891 cd211 c2611 ce811 c3b21 c7c21 cbb21 c5e61'});

Object.assign(ICON,{star:'y7123 y14e2 y36a2 y4882 y3a42 y9a42 w7421'});
const SPEAKER='w2634 w5516 w6418 w731a ';
Object.assign(ICON,{loud:SPEAKER+'w9614 wb418',hush:SPEAKER+'r9511 ra611 rb711 rc811 rd911 rd511 rc611 ra811 r9911',next:'w232a w4428 w6526 w8624 wb32a'});
for(const k in SRC.i)if(ICON[k]&&!k.startsWith('@'))delete ICON[k];
