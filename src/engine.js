// ---- data ----
const P={
 local:{n:'Adventurer',d:'Tips 2. Gets on with everyone.',b:2},
 bard:{n:'Bard',d:'Tips 1. Doubles the tips of both neighbours.',b:1},
 wolf:{n:'Werewolf',d:'Tips 4. At midnight he scares off his neighbours and tips 22. A beast.',b:4,m:1,a:1},
 vamp:{n:'Vampire',d:'Tips 3. After each bell she drinks an Adventurer next to her and tips 4 more from then on.',b:3,m:1},
 ghost:{n:'Ghost',d:'Tips 2, plus 4 for each empty chair next to her.',b:2,m:1},
 dwarf:{n:'Dwarf',d:'Tips 3, plus 3 for each dwarf next to him.',b:3},
 cat:{n:'Goblin',d:'Tips nothing at first, then 3 more every hour he stays.',b:0,m:1},
 gamb:{n:'Gambler',d:'Tips 10 or nothing.',b:0},
 ogre:{n:'Ogre',d:'Tips 9. Neighbours tip 3 less.',b:9,m:1,u:['Survive night 2','night',2]},
 skel:{n:'Skeleton',d:'Tips 4. Counts as an empty chair.',b:4,m:1,u:['Survive night 3','night',3]},
 gossip:{n:'Giant',d:'Tips 2, plus 4 for each different kind of guest next to him.',b:2,m:1,u:['Grant 3 requests','wish',3]},
 pirate:{n:'Minotaur',d:'Tips 4, plus 3 for every guest thrown out tonight. A beast.',b:4,m:1,a:1,u:['Have 3 guests thrown out in feuds','thrown',3]},
 dig:{n:'Gravedigger',d:'Tips 2, plus 1 for everyone who has left tonight.',b:2,u:['Survive night 1 three times','first',3]},
 bounc:{n:'Orc',d:'Tips 3. Rivals next to him always behave, so they tip triple.',b:3,m:1,u:['See 8 feuds','feuds',8]},
 witch:{n:'Witch',d:'Copies the best tip next to her.',b:0,m:1,u:['Take 120 from one bell','bell',120]},
 strange:{n:'Rogue',d:'Tips 13 with nobody next to him, otherwise 1.',b:1,u:['Survive night 4','night',4]},
 priest:{n:'Cleric',d:'Tips 2, plus 6 for each monster next to her.',b:2,u:['Survive night 5','night',5]},
 druid:{n:'Druid',d:'Tips 2, plus 6 for each beast in the tavern. Werewolves next to her stay calm at midnight.',b:2,u:['Grant 6 requests','wish',6]}};
const FEUDS=[['dwarf','cat'],['wolf','vamp'],['bard','ghost'],['dwarf','ogre'],['vamp','priest'],['witch','priest'],['gamb','pirate'],['gossip','strange'],['skel','dig'],['gamb','dwarf'],['ghost','cat'],['druid','skel']];
const hates=k=>FEUDS.filter(f=>f.includes(k)).map(f=>f[0]===k?f[1]:f[0]);
// w: who a relic works with, shown on its card
const RELICS={
 bell:{n:'Echoing bell',d:'The table that pays least pays twice.',w:[]},
 mug:{n:'Free refills',d:'Adventurers tip 3 more.',w:['local']},
 lute:{n:'Golden lute',d:'Bards triple their neighbours instead of doubling them.',w:['bard']},
 bone:{n:"Meaty bone",d:'Werewolves still tip 22 at midnight, but nobody runs away.',w:['wolf']},
 garlic:{n:'Garlic bread',d:'Vampires stop drinking the Adventurer beside them, but still tip 4 more after each bell.',w:['vamp','local']},
 candle:{n:'Séance candle',d:'Ghosts and Skeletons tip 4 more.',w:['ghost','skel']},
 tools:{n:"Carpenter's tools",d:'Every broken chair is mended, so you can use it.',w:[]},
 sign:{n:"Quest board",d:'One more guest arrives at 8pm.',w:[]},
 cushion:{n:'Best seats',d:'Fire pays 6, the dark corner pays 10 and the harp triples.',w:[]},
 glove:{n:"Arena bets",d:'The crowd bets on feuds. Each one pays you 12.',w:['dwarf','cat','pirate']},
 shoe:{n:'Loaded dice',d:'Gamblers always tip 10.',w:['gamb']},
 wheels:{n:"Floating chairs",d:'Move anyone, even after they have settled.',w:[]},
 stein:{n:'Dwarven ale',d:'Dwarves tip 6 for each dwarf next to them, not 3.',w:['dwarf']},
 mats:{n:'Sharing platter',d:'Anyone with two or more neighbours tips 2 more.',w:['gossip','bard']},
 clock:{n:'Happy hour',d:'The first bell pays triple.',w:[]},
 // bought in the cellar
 boot:{n:'Steel toe boot',d:'Anyone thrown out in a feud pays 20 on the way.',w:['dwarf','cat','pirate'],c:40},
 shaker:{n:"Alchemist's flask",d:'Recipes pay each guest 4 more.',w:[],c:50},
 jar:{n:'Tip jar',d:'Everyone tips 1 more for each hour they have stayed.',w:['cat'],c:50},
 coals:{n:'Hot coals',d:'Neighbours of the fire seat get its bonus too.',w:[],c:40},
 moon:{n:'Full moon',d:'Monsters tip 3 more.',w:['wolf','vamp','ghost','cat','ogre','skel','bounc','witch','gossip','pirate'],c:50},
 cloak:{n:"Coat check",d:'Anyone who gives up a chair early pays 5 as they leave.',w:['vamp','dig'],c:40}};
// ---- recipes: found by trying them. k: guests sitting side by side (for three, the middle one touches both). r: two relics held together ----
const RECIPES={
 stag:{n:'Party of three',k:['local','local','local'],a:4},ratter:{n:'Pickpocket',k:['cat','local'],a:3},lucky:{n:'Rigged game',k:['gamb','cat'],a:5},howl:{n:'Howling chorus',k:['bard','wolf'],a:5},
 night:{n:'Night shift',k:['vamp','ghost'],a:5},poker:{n:'High stakes',k:['gamb','gamb'],a:6},duet:{n:'Duet',k:['bard','bard'],a:7},contest:{n:'Drinking contest',k:['dwarf','dwarf','dwarf'],a:7},
 blood:{n:'Bloody mead',k:['local','vamp','local'],a:4},folk:{n:'Mining song',k:['dwarf','bard'],a:5},coven:{n:'Goblin potion',k:['witch','cat'],a:7},haunt:{n:'Haunted house',k:['ghost','skel'],a:6},
 seance:{n:'Seance',k:['ghost','witch'],a:7},grave:{n:'Graveyard shift',k:['dig','ghost'],a:6},shanty:{n:'Bull dance',k:['bard','pirate'],a:7},ladies:{n:'Boss fight',k:['witch','gossip','vamp'],a:11},
 guard:{n:'Wolf riders',k:['bounc','wolf'],a:7},heavy:{n:'War band',k:['ogre','bounc'],a:8},confess:{n:'Blessing',k:['priest','local'],a:5},map:{n:'Labyrinth map',k:['pirate','dig'],a:8},
 dogbone:{n:'Dog and bone',k:['wolf','skel'],a:8},brew:{n:'Poisoned blade',k:['strange','witch'],a:10},tales:{n:'Big folk',k:['ogre','gossip'],a:7},
 wild:{n:'Wild shape',k:['druid','wolf'],a:8},tame:{n:'Tamed beast',k:['druid','pirate'],a:9},grove:{n:'Song of the grove',k:['druid','bard'],a:7},classic:{n:'The classic party',k:['strange','priest','dwarf'],a:12},
 fight:{n:'Fight club',r:['boot','glove'],d:'Every feud throws someone out.'},bloodmoon:{n:'Blood moon',r:['bone','moon'],d:'Werewolves tip 22 at every bell.'},roller:{n:'High roller',r:['shoe','jar'],d:'Gamblers tip 20.'},
 beerhall:{n:'Beer hall',r:['stein','mug'],d:'Dwarves treat Adventurers as dwarves.'},encore:{n:'Encore',r:['lute','clock'],d:'The last bell pays double.'},grand:{n:'Grand opening',r:['sign','clock'],d:'The second bell pays triple too.'},
 inferno:{n:'Inferno',r:['cushion','coals'],d:'Tips by the fire count double.'},souls:{n:'Lost souls',r:['candle','cloak'],d:'Ghosts tip 2 more for everyone who has left tonight.'},crowd:{n:'Crowded house',r:['tools','mats'],d:'Anyone with two neighbours tips 6 more.'},
 buffet:{n:'All you can bite',r:['garlic','mug'],d:'Vampires grow twice as fast.'},peal:{n:'Full peal',r:['bell','jar'],d:'Your best table pays twice as well.'}};
const fused=(s,k)=>RECIPES[k].r.every(x=>s.relics.includes(x));
// ---- pints: powers, one use a night each, two to a run ----
const PINTS={
 stout:{n:'Midnight stout',d:'Every tip counts double at the next bell.'},
 lager:{n:'Loose lager',d:'Move anyone you like until the next bell.'},
 cider:{n:'Rough cider',d:'Swap everyone at the door for new guests.'},
 bitter:{n:'Best bitter',d:'Every rival behaves, and nobody runs or gets drunk, at the next bell.'},
 twin:{n:'Double vision',d:'Copy the first guest at the door.',c:60},
 absinthe:{n:'Green fairy',d:'Every seated request counts as met at the next bell.',c:60},
 porter:{n:'Slow porter',d:'Everyone seated tips 3 more for the rest of the night.',c:80},
 shine:{n:'Moonshine',d:'Recipes pay triple at the next bell.',c:80}};
// ---- antes: seven nights each. Beat one and you must take a curse into the next. w: the first ante a curse can turn up in ----
// every curse cuts both ways. need: guests who must be unlocked first. not: curses it can't share a run with
const CURSES={
 thirst:{n:'Greedy landlord',d:'Targets are 15% higher.',up:'Fire, dark corner and harp bonuses double.',w:2},
 rowdy:{n:'Rowdy crowd',d:'Feuds throw someone out 4 times in 10, not 2.',up:'Anyone thrown out pays 15.',w:2},
 blind:{n:'Foggy windows',d:"You can't see who is coming next.",up:'One more guest arrives every hour.',w:2},
 tax:{n:'Tax collector',d:'He takes 50 from the till at 10pm.',up:'The last bell pays a quarter more.',w:2},
 rickety:{n:'Woodworm',d:'Two more broken chairs every night.',up:'Everyone at a full table tips 3 more.',w:2},
 cats:{n:'Goblin raid',d:'A Goblin takes an empty chair every hour, wherever he likes.',up:'They tip like any other Goblin.',w:2,not:['barred']},
 bus:{n:'Dungeon run',d:'Every Adventurer leaves at 11pm.',up:'Each pays 12 on the way out.',w:2},
 pack:{n:'Blood hunt',d:'At the 11pm bell each Werewolf eats a Vampire, anywhere in the tavern.',up:'A fed Werewolf tips double at midnight.',w:2,need:['wolf','vamp'],not:['barred']},
 lute:{n:'Snapped strings',d:'Bards no longer boost anyone.',up:'Bards tip 12 themselves.',w:3},
 swap:{n:'Musical chairs',d:'Everyone swaps chairs at random at 10pm.',up:'They all tip 4 more from then on.',w:3},
 barred:{n:'No monsters',d:'Monsters are turned away at the door.',up:'At midnight every human has a 1 in 5 chance of turning into a Werewolf.',w:3,not:['pack','hungry','cats']},
 dry:{n:'Dry spell',d:'You can only drink one pint a night.',up:'Drinking it pays 75.',w:3},
 fussy:{n:'Bare shelves',d:'Relics and regulars offer one fewer choice.',up:'Recipes pay each guest 3 more.',w:3},
 hungry:{n:'Thirsty vampires',d:'They drink anyone who is not a monster.',up:'They grow twice as fast.',w:3,not:['barred']}};
// each ante's targets: the room's own goal times m, plus p. Past ante 4 everything grows by 30% a time
const RAISE=[[1,0],[.8,560],[.9,860],[1.1,1100]],ante=s=>Math.ceil(s.night/(s.endless?5:7)),lapEnd=s=>s.night%(s.endless?5:7)===0;// endless: rooms in any order, a curse every five nights
const goalFor=s=>{if(s.endless){const n=s.night;return 280+70*n+3.2*n*n}const a=ante(s),[m,p]=RAISE[Math.min(a,4)-1];return(PUBS[s.pub].goal[leg(s)-1]*m+p)*1.3**Math.max(0,a-4)};
const cursePick=s=>shuf(Object.keys(CURSES).filter(k=>{const c=CURSES[k];return!s.curses.includes(k)&&c.w<=ante(s)+1&&!(c.need||[]).some(x=>!s.pool.includes(x))&&!(c.not||[]).some(x=>s.curses.includes(x))})).slice(0,3);
const human=k=>!P[k].m;
const cursed=(s,k)=>s.curses.includes(k);
const SPOT={fire:{n:'By the fire',d:'3 more tips',t:['+3','+6']},dark:{n:'Dark corner',d:'monsters tip 5 more',t:['+5','+10']},juke:{n:'Enchanted harp',d:'tips count double',t:['x2','x3']}};
const WISH={fire:'to sit by the fire',dark:'the dark corner',juke:'the harp',alone:'nobody next to them',two:'two or more neighbours',local:'to sit next to an Adventurer',monster:'to sit next to a monster',busy:'four or more at their table'};
const BRIEF={fire:'by the fire',dark:'dark corner',juke:'by the harp',alone:'no neighbours',two:'2 neighbours',local:'by an Adventurer',monster:'by a monster',busy:'table of 4'};
const NIGHTS=7,HRS=['8pm','9pm','10pm','11pm','12am'];
const TROUBLE={4:'Leaky roof: broken chairs everywhere.',5:'Derby night: rivals arrive every hour.',6:'Noise complaint: bards only add half as much.'};
const START=['local','bard','wolf','vamp','ghost','dwarf','cat','gamb'];
let uid=1;
const tweak={odds:null,easy:false,speed:1};// developer tools set these
// ---- luck: ordinary runs use Math.random. A daily run reseeds before every roll from the day and what the roll is for,
// so one player's choices never shift the guests another player gets ----
let luck=Math.random;
function dice(s,tag){if(!s.daily){luck=Math.random;return}let h=2166136261;for(const c of`v3|${s.daily}|${s.night}|${tag}`)h=Math.imul(h^c.charCodeAt(0),16777619);
 luck=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=n=>luck()*n|0,has=(s,r)=>s.relics.includes(r),shuf=a=>{for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
// ---- rooms: one hand-made room per night, the same every run, so a loss teaches you something ----
// 1 2 3 tables, s chair, F fire, D dark corner, J harp, P pillar, X broken chair, Z sleeping drinker
// w is a wet chair, for the Anchor
const PUBS={
 arms:{n:'The Cursed Arms',d:'Where it all began.',goal:[340,380,590,730,970,900,1440],rooms:[
 ['The snug',      '.s.....|s1s.s2s|.F...s.|.......|..sss..|.J333s.|..s.s..'],
 ['The long table',  'sss.sss|11F.222|....D.X|.......|.sZ.ss.|s33333s|.......'],
 ['Pillars',       '.sP.F2s|s1s.s2.|.s..X2s|.......|.s.P.s.|D33333J|.......'],
 ['Leaky roof',    'F1s.s2s|s1X.X2D|.......|.......|..sXs..|.J333s.|..X.X..'],
 ['Close quarters','ss..FsP|s1X.s2.|.s...s.|.......|.ss.sJ.|.33333.|.D.X...'],
 ['The horseshoe', 's11111s|F1sDs1s|.1...1P|.......|.s...s.|s2s.X3s|.X...J.'],
 ['Full house',    'Fss.ssD|s11.22s|s.....P|.......|..ssZ..|.s333J.|..sXs..']]},
 anchor:{n:'The Drowned Anchor',d:'High tide at 11pm: blue chairs flood, and whoever sits there floats off.',goal:[330,290,510,750,850,800,1260],c:150,rooms:[
 ['Low tide',      'ss..sF.|11s.2s.|sw..2w.|.......|..sss..|.J333s.|..w.w..'],
 ['The jetty',     's1s.s2s|s1w.w2s|.1..D2.|.......|.s.s.s.|F33333w|.......'],
 ['Rock pool',     '.ss.Pss|s11.22w|.F...J.|.......|s.ww.s.|.3333..|.s..s..'],
 ['The wreck',     'sX..Xs.|s1w.w2D|.s...s.|.......|.sXJs..|.3333w.|.X..X..'],
 ['Smugglers',     'F1s.s2s|s1..s2P|w1s.s2w|.......|.ssDss.|.33333.|.w...w.'],
 ['Storm warning', 'w11111w|s1sJs1s|.1...1.|.......|.P...s.|s2w.X3F|.s...s.'],
 ['High water',    'Fsw.wsD|s11.22s|w.....w|.......|.sssss.|.J333s.|..w.w..']]},
 crypt:{n:'The Crypt Cellar',d:'Nobody stays gone: anyone thrown out, scared off or drunk leaves a Ghost on their chair.',goal:[310,400,640,810,810,780,1580],c:350,rooms:[
 ['Gravel path',   'D..s.s.|s1s.2s.|.s..2s.|.......|.s.s.s.|s33333D|.......'],
 ['Twin tombs',    's11s.2s|s11D.2s|.s...2F|.......|.ss.ss.|.33333.|..J....'],
 ['The ossuary',   'sPs.sPs|s1s.s2s|D...F.s|.......|..sss..|P.333.P|..D.s..'],
 ['Cave-in',       'X1D.X2s|s1s.s2X|.......|.......|.sX.sX.|J33333D|.s...s.'],
 ['The choir',     'sss.sss|111.222|D.s.s.D|.......|.sPFPs.|.33333.|..s.s..'],
 ['Catacomb',      's.sPs.s|1111111|DP.J.Ps|.......|s2s.s3s|.F...X.|.......'],
 ['The altar',     'Ds...sD|s11.22s|.s...s.|.......|sssJsss|.33333.|P.s.s.P']]}};
function near(room){for(const a of room.seats)a.nb=room.seats.map((b,j)=>j).filter(j=>{const b=room.seats[j];return b!==a&&b.t===a.t&&Math.abs(a.x-b.x)<2&&Math.abs(a.y-b.y)<2})}
const leg=s=>s.endless?s.leg:(s.night-1)%7+1;// nights past seven go round again
function makeRoom(s){const mend=has(s,'tools'),[name,plan]=PUBS[s.pub].rooms[leg(s)-1],g=plan.split('|'),room={name,seats:[],wood:[],obs:[]},at=(x,y)=>+(g[y]?.[x])||0;
 const table=(x,y)=>(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1)||at(x-1,y-1)||at(x+1,y-1)||at(x-1,y+1)||at(x+1,y+1))-1;
 g.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='.')return;if(+c)return room.wood.push({x,y,t:c-1});const t=table(x,y);
  if(c==='P'||c==='X'&&!mend)return room.obs.push({x,y,t,k:c==='P'?'pillar':'broken'});const q={x,y,t};if(c==='Z')q.drunk=1;if(c==='w')q.wet=1;const sp={F:'fire',D:'dark',J:'juke'}[c];if(sp)q.sp=sp;room.seats.push(q)}));
 if(cursed(s,'rickety'))for(let k=0;k<2;k++){const f=room.seats.filter(q=>!q.sp&&!q.drunk&&room.seats.filter(z=>z.t===q.t).length>3);if(!f.length)break;const q=f[(leg(s)*5+k*3)%f.length];room.seats.splice(room.seats.indexOf(q),1);room.obs.push({x:q.x,y:q.y,t:q.t,k:'broken'})}
 near(room);return room}
const isOpen=(s,i)=>{const q=s.room.seats[i];return(!q.drunk||s.hour>=2)&&!(q.wet&&s.hour>=3)};
// ---- scoring: pure, used by the bell, the preview and the balance bot ----
// a: who sits where. o.roll settles gamblers, o.mute lists guests who refuse to tip and o.hot those who tip triple; without o.mute a feud counts as nothing, and maybe says what it could pay
const pairs=(s,a=s.at)=>{const out=[],calm=i=>s.room.seats[i].nb.some(j=>a[j]?.k==='bounc');a.forEach((q,i)=>q&&s.room.seats[i].nb.forEach(j=>{if(j>i&&a[j]&&hates(q.k).includes(a[j].k)){const p=[i,j];p.sure=!!s.fx.bitter||calm(i)||calm(j);out.push(p)}}));return out};
// a feud is a gamble: half the time both tip triple, 2 in 10 someone is thrown out, otherwise neither tips. p.sure means they will behave
const feudOdds=s=>{const out=tweak.odds??(fused(s,'fight')?1:cursed(s,'rowdy')?.4:.2);return{out,hot:Math.min(1-out,.5)}};
// who bolts at midnight, and the room without them
function scare(s){const a=[...s.at],scared=[];if(s.hour===4&&!has(s,'bone')&&!s.fx.bitter)a.forEach((q,i)=>{const nb=s.room.seats[i].nb;if(q?.k==='wolf'&&!nb.some(j=>a[j]?.k==='druid'))nb.forEach(j=>{if(a[j]&&a[j].k!=='wolf'){scared.push(a[j]);a[j]=null}})});return{a,scared}}
// in since 8pm and still here at midnight
const loyal=(s,q)=>s.hour===4&&q.h>=4;
// every recipe on the floor right now, with the chairs it uses
function combos(s,a=s.at){const out=[],here=new Set(a.map(q=>q?.k));for(const id in RECIPES){const k=RECIPES[id].k;if(!k||!k.every(x=>here.has(x)))continue;s.room.seats.forEach((S,i)=>{if(!a[i])return;const nb=S.nb.filter(j=>a[j]);
  if(k.length===2){for(const j of nb)if(a[i].k===k[0]&&a[j].k===k[1]&&(k[0]!==k[1]||j>i))out.push({id,at:[i,j]})}
  // any of the three may sit in the middle, except where the order matters
  else for(let x=0;x<nb.length;x++)for(let y=x+1;y<nb.length;y++){const g=[a[i].k,a[nb[x]].k,a[nb[y]].k];if(id==='blood'?g[0]==='vamp'&&g[1]==='local'&&g[2]==='local':[...g].sort().join()===[...k].sort().join())if(!out.some(o=>o.id===id&&[i,nb[x],nb[y]].every(z=>o.at.includes(z))))out.push({id,at:[i,nb[x],nb[y]]})}})}return out}
// o.known: only count these recipes, so the preview never gives an undiscovered one away
function score(s,o={}){
 const seats=s.room.seats,mid=s.hour===4,{a,scared}=scare(s),maybe={},why={},doubled=[];
 const feud=pairs(s,a),risk=new Set(feud.filter(p=>!p.sure).flat().map(i=>a[i].id)),hot=o.hot||feud.filter(p=>p.sure).flat().map(i=>a[i].id).filter(x=>!risk.has(x)),out={},cu=1+(has(s,'cushion')?1:0)+(cursed(s,'thirst')?1:0),full=[0,1,2].map(t=>seats.every((q,i)=>q.t!==t||!isOpen(s,i)||a[i])),base=[],extra=[],rel={},whyR={},flask=[],by=(q,k,v)=>{if(v)(rel[q.id]??=[]).push([k,v])},made=combos(s,a).filter(c=>!o.known||o.known.includes(c.id)),seen=new Set();
 for(const c of made)for(const i of c.at){const t=c.id+i;if(seen.has(t))continue;seen.add(t);extra[i]=(extra[i]||0)+(RECIPES[c.id].a+(has(s,'shaker')?4:0)+(cursed(s,'fussy')?3:0))*(s.fx.shine?3:1);if(has(s,'shaker'))flask[i]=(flask[i]||0)+4*(s.fx.shine?3:1)}
 a.forEach((q,i)=>{if(!q)return;const S=seats[i],n=S.nb.map(j=>a[j]).filter(Boolean),k=q.k;let t=P[k].b+q.b+(extra[i]||0);by(q,'shaker',flask[i]);
  if(k==='local'&&has(s,'mug')){t+=3;by(q,'mug',3)}if(k==='wolf'&&(mid||fused(s,'bloodmoon')))t=22*(q.fed?2:1)+(extra[i]||0);if(k==='bard'&&cursed(s,'lute'))t+=11;if(cursed(s,'rickety')&&full[S.t])t+=3;if(has(s,'moon')&&P[k].m){t+=3;by(q,'moon',3)}if(has(s,'jar')){t+=q.h;by(q,'jar',q.h)}if(k==='ghost'&&fused(s,'souls'))t+=2*s.left;
  if(k==='ghost')t+=4*S.nb.filter(j=>isOpen(s,j)&&(!a[j]||a[j].k==='skel')).length;if((k==='ghost'||k==='skel')&&has(s,'candle')){t+=4;by(q,'candle',4)}
  if(k==='dwarf'){const c=n.filter(z=>z.k==='dwarf'||z.k==='local'&&fused(s,'beerhall')).length;t+=c*(has(s,'stein')?6:3);if(has(s,'stein'))by(q,'stein',c*3)}if(k==='cat')t+=3*q.h;if(k==='gamb'){const c=has(s,'shoe')?(fused(s,'roller')?20:10):0;t+=c||(o.roll?o.roll():0);by(q,'shoe',c)}
  if(k==='dig')t+=s.left;if(k==='druid')t+=6*a.filter(z=>z&&P[z.k].a).length;if(k==='pirate')t+=3*s.fights;if(k==='strange'&&!n.length)t=13;if(k==='gossip')t+=4*new Set(n.map(z=>z.k)).size;if(k==='priest')t+=6*n.filter(z=>P[z.k].m).length;
  if(S.sp==='fire'||has(s,'coals')&&S.nb.some(j=>seats[j].sp==='fire')){t+=3*cu;if(S.sp!=='fire')by(q,'coals',3*cu);else if(has(s,'cushion'))by(q,'cushion',3)}if(S.sp==='dark'&&P[k].m){t+=5*cu;if(has(s,'cushion'))by(q,'cushion',5)}if(n.length>1&&has(s,'mats')){const c=fused(s,'crowd')?8:2;t+=c;by(q,'mats',c)}
  t-=3*n.filter(z=>z.k==='ogre').length;base[i]=Math.max(0,t)});
 a.forEach((q,i)=>{if(q?.k==='witch')base[i]+=Math.max(0,...seats[i].nb.filter(j=>a[j]&&a[j].k!=='witch').map(j=>base[j]))});
 const tb=[0,0,0],lute=cursed(s,'lute')?0:(has(s,'lute')?2:1)*(leg(s)===6?.5:1);
 a.forEach((q,i)=>{if(!q)return;const S=seats[i],m=1+lute*S.nb.filter(j=>a[j]?.k==='bard').length;const mu=[[m,has(s,'lute')&&'lute'],[S.sp==='juke'?1+cu:1,has(s,'cushion')&&'cushion'],[has(s,'clock')&&(s.hour===0||s.hour===1&&fused(s,'grand'))?3:1,'clock'],[mid&&fused(s,'encore')?2:1,'clock'],[S.sp==='fire'&&fused(s,'inferno')?2:1,'coals'],[s.fx.stout?2:1],[loyal(s,q)?2:1],[hot.includes(q.id)&&!(o.mute||[]).includes(q.id)?3:1]].filter(x=>x[0]>1);why[q.id]=mu.map(x=>x[0]);whyR[q.id]=mu.map(x=>x[1]||'');let v=base[i]*m*(S.sp==='juke'?1+cu:1)*(has(s,'clock')&&(s.hour===0||s.hour===1&&fused(s,'grand'))?3:1)*(mid&&fused(s,'encore')?2:1)*(S.sp==='fire'&&fused(s,'inferno')?2:1)*(s.fx.stout?2:1)*(mid&&cursed(s,'tax')?1.25:1);if(loyal(s,q))v*=2;if(o.mute){if(o.mute.includes(q.id))v=0;else if(hot.includes(q.id))v*=3}else if(risk.has(q.id)){maybe[q.id]=Math.round(v*3);v=o.ev?v*3*feudOdds(s).hot:0}else if(hot.includes(q.id))v*=3;tb[S.t]+=out[q.id]=Math.round(v)});
 let twice=-1;if(has(s,'bell')){const L=[0,1,2].filter(t=>tb[t]>0).sort((x,y)=>tb[x]-tb[y]);if(L.length){twice=L[0];doubled.push(twice);a.forEach((q,i)=>{if(q&&seats[i].t===twice)out[q.id]*=2});tb[twice]*=2;if(L.length>1&&fused(s,'peal')){const b=L[L.length-1];doubled.push(b);a.forEach((q,i)=>{if(q&&seats[i].t===b)out[q.id]*=2});tb[b]*=2}}}
 return{out,tb,twice,scared,feud,made,maybe,hot,why,whyR,rel,doubled,base,sum:tb[0]+tb[1]+tb[2],risky:risk.size>0||a.some(q=>q?.k==='gamb')&&!has(s,'shoe')}}
// feuds settle before tips
// what happens when someone gives up a chair before closing
const leave=(s,i,back=true)=>{const q=s.at[i];s.left++;if(has(s,'cloak'))s.tab+=5;s.at[i]=back&&s.pub==='crypt'&&q.k!=='ghost'?mk('ghost'):null;return q};
function brawl(s){const ev=[],{out,hot}=feudOdds(s);for(const p of pairs(s,scare(s).a)){const [i,j]=p,x=s.at[i],y=s.at[j];if(!x||!y)continue;const z=p.sure?.99:luck();if(!p.sure&&z<out){const l=rnd(2)?i:j;ev.push({i,j,out:l,q:s.at[l]});leave(s,l);s.fights++;if(has(s,'boot'))s.tab+=20;if(cursed(s,'rowdy'))s.tab+=15}else ev.push(p.sure||z>=1-hot?{i,j,hot:[x.id,y.id],sure:p.sure}:{i,j,mute:[x.id,y.id]});if(has(s,'glove'))s.tab+=12}return ev}
// a run short of relics finds one on the floor, so one missed request doesn't sink it
const pity=s=>!s.won&&s.relics.length<Math.min(3,s.night/3|0);
function after(s,r){const gone=[];s.at.forEach((q,i)=>{if(q&&r.scared.includes(q)){gone.push([i,q]);leave(s,i)}});
 s.at.forEach((v,i)=>{if(v?.k!=='vamp')return;const j=s.room.seats[i].nb.find(j=>s.at[j]&&(s.at[j].k==='local'||cursed(s,'hungry')&&!P[s.at[j].k].m));if(j!==undefined){v.b+=4*(1+(fused(s,'buffet')?1:0)+(cursed(s,'hungry')?1:0));if(!has(s,'garlic')&&!s.fx.bitter){gone.push([j,s.at[j]]);leave(s,j)}}});
 if(s.hour===3&&cursed(s,'pack')&&!s.fx.bitter)for(const w of s.at.filter(q=>q?.k==='wolf')){const j=s.at.findIndex(q=>q?.k==='vamp');if(j<0)break;gone.push([j,s.at[j],'Eaten!']);leave(s,j);w.fed=1}
 return gone}
// ---- requests ----
function met(s,q){const i=s.at.indexOf(q);if(i<0||!q.wish)return false;if(s.fx.absinthe)return true;const S=s.room.seats[i],n=S.nb.map(j=>s.at[j]).filter(Boolean);
 return q.wish.c.every(c=>SPOT[c]?S.sp===c:c==='alone'?!n.length:c==='two'?n.length>1:c==='local'?n.some(z=>z.k==='local'):c==='monster'?n.some(z=>P[z.k].m):s.at.filter((z,j)=>z&&s.room.seats[j].t===S.t).length>3)}
function wish(s,q,prize){const S=s.room.seats.filter(z=>!z.drunk),spots=S.filter(z=>z.sp),soc=['alone','two','busy',...(q.k==='vamp'?[]:['local']),...(['wolf','vamp'].includes(q.k)||cursed(s,'barred')?[]:['monster'])];
 let c;if(s.night>3&&rnd(2)){const z=spots[rnd(spots.length)];c=[z.sp,z.nb.length>1?soc.filter(x=>x!=='busy')[rnd(soc.length-1)]:'alone']}else c=[rnd(2)?spots[rnd(spots.length)].sp:soc[rnd(soc.length)]];
 if(c.includes('two')&&!S.some(z=>z.nb.length>1)||c.includes('busy')&&![0,1,2].some(t=>S.filter(z=>z.t===t).length>3))c=[spots[0].sp];q.wish={c,prize,p:0}}
function settle(s){const done=[];for(const q of s.at)if(q?.wish&&q.wish.p<2&&met(s,q)){const a=s.asks?.find(a=>a.id===q.id);if(a)a.p++;if(++q.wish.p<2)continue;done.push(q);if(q.wish.prize==='tips')s.tab+=20;else s.won++}return done}
// ---- the night ----
const mk=k=>({id:uid++,k,h:0,b:0});
// each slot at the door is a regular two times in three, otherwise a walk-in: half of those are Adventurers
const welcome=(s,k)=>!cursed(s,'barred')||!P[k].m;
function guest(s){let k;if(luck()<.67){if(s.daily)k=s.deck[rnd(s.deck.length)];else{if(!s.bag.length)s.bag=shuf([...s.deck]);k=s.bag.pop()}}else k=luck()<.5?'local':s.pool[rnd(s.pool.length)];
 if(!welcome(s,k)){const h=s.pool.filter(x=>!P[x].m);k=h[rnd(h.length)]}return k}
const asksOf=L=>L.flatMap((l,h)=>l.filter(q=>q?.wish).map(q=>({id:q.id,k:q.k,h,c:q.wish.c,prize:q.wish.prize,p:q.wish.p})));
const LESSON=[['bard','local','local'],['gamb','local','ghost'],['wolf','cat','dwarf'],['vamp','local','local'],['dwarf','local','gamb']];
function openNight(s){s.hour=0;s.tab=0;s.left=0;s.fights=0;s.won=0;s.pile=[0,0,0];s.log={feud:0,runs:0,home:0,bells:[]};s.fresh=[];s.bag=[];const first=s.coach&&s.night===1;
 dice(s,'room');if(s.endless)s.leg=s.night===1?1:shuf([1,2,3,4,5,6,7].filter(n=>n!==s.leg))[0];s.room=makeRoom(s);s.fx={};s.used=[];
 s.at=s.room.seats.map(()=>null);const n=h=>(s.night>2?4:3)+(has(s,'sign')&&!h?1:0)+(cursed(s,'blind')?1:0);/* from night 3 there are more guests than chairs */s.line=first?LESSON.map(h=>h.map(mk)):HRS.map((_,h)=>[...Array(n(h))].map((_,i)=>{dice(s,`guest ${h} ${i}`);return mk(guest(s))}));
 // rivals turn up together: once a night from night 2, every hour on derby night
 dice(s,'rivals');if(!first&&s.night>1){const fs=FEUDS.filter(f=>f.every(k=>s.pool.includes(k)&&welcome(s,k)));(leg(s)===5?[0,1,2,3,4]:[1+rnd(3)]).forEach(h=>{const f=fs[rnd(fs.length)];s.line[h][0]=mk(f[0]);s.line[h][1]=mk(f[1]);shuf(s.line[h])})}
 dice(s,'wish');if(first)s.line[1][0].wish={c:['fire'],prize:'relic',p:0};else{const pick=(h,p)=>{const q=s.line[h][rnd(s.line[h].length)];if(!q.wish)wish(s,q,p)};pick(rnd(3),'relic');if(s.night>1)pick(1+rnd(2),'tips')}
 s.asks=asksOf(s.line);s.q=s.line.shift()}
function nextHour(s){dice(s,'hour '+s.hour);s.left+=s.q.length;s.log.home+=s.q.length;for(const q of s.at)if(q)q.h++;s.hour++;s.fresh=[];s.fx={};s.q=s.line.shift()||[];const f=[],all=s.at.map((q,i)=>i),note=(t,d)=>f.push([t,d]);// what changed on the hour, for the banners
 if(s.hour===2&&cursed(s,'tax')){const x=Math.min(50,s.tab);s.tab-=x;note('Tax collector',`He takes ${x} from the till.`)}
 if(s.hour===2&&cursed(s,'swap')){const on=all.filter(i=>s.at[i]),who=shuf(on.map(i=>s.at[i]));if(on.length>1){on.forEach((i,n)=>{s.at[i]=who[n];who[n].b+=4});note('Musical chairs','Everyone swaps. They all tip 4 more.')}}
 if(s.hour===3){const wet=all.filter(i=>s.room.seats[i].wet&&s.at[i]);wet.forEach(i=>leave(s,i,false));if(s.room.seats.some(z=>z.wet))note('High tide',wet.length?`${wet.length} of your guests float${wet.length>1?'':'s'} off.`:'The blue chairs are gone for tonight.')}
 if(s.hour===3&&cursed(s,'bus')){const on=all.filter(i=>s.at[i]?.k==='local');on.forEach(i=>{leave(s,i);s.tab+=12});if(on.length)note('Dungeon run',`${on.length} Adventurer${on.length>1?'s leave':' leaves'}, paying ${on.length*12}.`)}
 if(s.hour<5&&cursed(s,'cats')){const e=all.filter(i=>!s.at[i]&&isOpen(s,i));if(e.length)s.at[e[rnd(e.length)]]=mk('cat')}
 if(s.hour===4&&cursed(s,'barred')){const on=s.at.filter(q=>q&&human(q.k)&&luck()<.2);on.forEach(q=>{q.k='wolf';q.b=0});if(on.length)note('Full moon',`${on.length} of your guests turn${on.length>1?'':'s'} into ${on.length>1?'Werewolves':'a Werewolf'}!`)}
 return f}
const target=s=>tweak.easy?1:s.coach&&s.night===1?180:Math.round(goalFor(s)*(cursed(s,'thirst')?1.15:1)/(ante(s)>1?10:1))*(ante(s)>1?10:1);
// drinking a pint
function drink(s,k){s.used.push(k);if(cursed(s,'dry'))s.tab+=75;dice(s,'cider '+s.hour);if(k==='cider')s.q=s.q.map(q=>q.wish?q:mk(guest(s)));else if(k==='twin'){const q=s.q[0];if(q)s.q.splice(1,0,mk(q.k))}else if(k==='porter')s.at.forEach(q=>{if(q)q.b+=3});else s.fx[k]=1}
