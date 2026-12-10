(function(){
'use strict';
/* ================= Utilitaires ================= */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const pad=n=>String(n).padStart(2,'0');
const dkey=(d=new Date())=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const DAY=86400000;
const isHan=c=>/\p{Script=Han}/u.test(c);
const hanOnly=s=>[...s].filter(isHan).join('');
const PUNCT=/^[，。？！、：；…—,.?!:;\-]+$/;
const VIEW=()=>$('#view');
const ICON_PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const ICON_MIC='<svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z"/></svg>';
const ICON_STAR=(on)=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 2.9 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>`;
const ICON_SNAIL='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="12" r="6"/><path d="M10 12a2.5 2.5 0 1 1 2.5-2.5M3 18h17l2-4"/></svg>';
const audioBtn=(text,cls='')=>`<button class="audio ${cls}" data-act="say" data-t="${esc(text)}" aria-label="Écouter">${ICON_PLAY}</button>`;
const slowBtn=t=>`<button class="audio slow" data-act="say" data-t="${esc(t)}" data-slow="1" aria-label="Écouter lentement" title="Lentement">${ICON_SNAIL}</button>`;
const MASCOT=(sz=96,mood='')=>`<svg class="mascot ${mood}" width="${sz}" height="${sz}" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="112" rx="34" ry="5" fill="rgba(0,0,0,.12)"/><rect x="18" y="16" width="84" height="88" rx="26" fill="#c8251d"/><rect x="18" y="16" width="84" height="44" rx="22" fill="#fff" opacity=".14"/><rect x="30" y="34" width="60" height="48" rx="18" fill="#fff7f0"/><ellipse cx="47" cy="54" rx="5" ry="${mood==='happy'?2.5:6}" fill="#1b1714"/><ellipse cx="73" cy="54" rx="5" ry="${mood==='happy'?2.5:6}" fill="#1b1714"/><path d="M50 67q10 ${mood==='sad'?-6:8} 20 0" stroke="#1b1714" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="38" cy="66" r="4" fill="#f6a39c"/><circle cx="82" cy="66" r="4" fill="#f6a39c"/><path d="M60 16v-8M52 9h16" stroke="#f2b631" stroke-width="5" stroke-linecap="round"/></svg>`;

/* ================= Données ================= */
const WORDS=[],W={},UW={};
for(const u of UNITS){UW[u.id]=[];for(const line of u.w.trim().split('\n')){const [h,p,f]=line.split('|');if(!f||W[h])continue;const w={h,p,f,u:u.id};WORDS.push(w);W[h]=w;UW[u.id].push(w)}}
const EX={};for(const l of EXAMPLES_RAW.trim().split('\n')){const [h,s,p,f]=l.split('|');if(f&&W[h])EX[h]={s,p,f}}
const GKEYS=[];for(const u of UNITS)for(const g of u.g)if(!GKEYS.includes(g))GKEYS.push(g);
const gUnit={};for(const u of UNITS)for(const g of u.g)gUnit[g]=u.id;
const PARTS=u=>{const ws=UW[u];const n=Math.ceil(ws.length/10);const size=Math.ceil(ws.length/n);const out=[];for(let i=0;i<n;i++)out.push(ws.slice(i*size,(i+1)*size));return out};
const STORY_OF={};STORIES.forEach((s,i)=>{(STORY_OF[s.u]=STORY_OF[s.u]||[]).push(i)});
const ALLSENT=[];for(const k of GKEYS)for(const e of GRAMMAR[k].e)ALLSENT.push({s:e[0],p:e[1],f:e[2],u:gUnit[k]});for(const [h,e] of Object.entries(EX))ALLSENT.push({s:e.s,p:e.p,f:e.f,u:W[h].u});

/* ================= État & sauvegarde ================= */
const LS='mandarinA2.v1';
const fresh=()=>({v:2,t:0,xp:0,days:{},frozen:{},srs:{},units:{},badges:{},tones:0,fav:{},stories:{},quests:null,chests:0,freeze:0,onb:false,why:'',lastSeen:'',set:{goal:50,rate:0.9,py:true,col:true,auto:true,sfx:true,remH:'19:00',notif:false,theme:'auto'},notifDay:'',st:{ok:0,ko:0,written:0,talks:0,exam:0,sessions:0,perfect:0,ms:0,spoken:0},goalDay:''});
function hydrate(R){const o=Object.assign(fresh(),R);o.set=Object.assign(fresh().set,R.set||{});o.st=Object.assign(fresh().st,R.st||{});o.frozen=o.frozen||{};o.fav=o.fav||{};o.stories=o.stories||{};if(R.xp>0&&R.onb===undefined)o.onb=true;return o}
let S=fresh();
try{const raw=localStorage.getItem(LS);if(raw)S=hydrate(JSON.parse(raw))}catch(e){}
const ICON_MOON='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const ICON_SUN='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const isDark=()=>S.set.theme==='dark'||(S.set.theme!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);
function applyTheme(){const r=document.documentElement;if(S.set.theme==='auto')r.removeAttribute('data-theme');else r.dataset.theme=S.set.theme;const b=document.getElementById('themeb');if(b){b.innerHTML=isDark()?ICON_SUN:ICON_MOON;b.setAttribute('aria-label',isDark()?'Passer en mode clair':'Passer en mode sombre');b.title=b.getAttribute('aria-label')}const m=document.querySelector('meta[name=theme-color]');if(m)m.content=isDark()?'#141113':'#c8251d'}
applyTheme();try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(S.set.theme==='auto')applyTheme()})}catch(e){}
let dbRef=null,dbReady=false,saveTimer=null,saving=false,dirty=false;
function save(){S.t=Date.now();try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}dirty=true;clearTimeout(saveTimer);saveTimer=setTimeout(pushRemote,1500);updateTop()}
async function pushRemote(){if(!dbRef||!dbReady||saving||!dirty)return;saving=true;dirty=false;try{await dbRef.set({d:JSON.stringify(S),t:S.t})}catch(e){dirty=true}saving=false;if(dirty)saveTimer=setTimeout(pushRemote,3000)}
async function initDB(){
 try{
  if(!window.claude||!window.claude.use)return;
  const db=await window.claude.use('db');if(!db)return;
  const user=await window.claude.use('user');if(!user)return;
  const id=await user.id();if(!id)return;
  dbRef=db.collection('data/users/'+id).doc('progress');
  const snap=await Promise.race([dbRef.get(),new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),10000))]);
  if(snap.exists){const d=snap.data();try{const R=JSON.parse(d.d);if((R.t||0)>(S.t||0)){S=hydrate(R);applyTheme();try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}if(!inSession)route()}else if((S.t||0)>(R.t||0))dirty=true}catch(e){}dbReady=true}
  else if(!(snap.metadata&&snap.metadata.fromCache)){dbReady=true;dirty=S.t>0}
  updateTop();if(dirty)pushRemote();
 }catch(e){}
}

/* ================= Audio ================= */
let zhVoices=[],tts=null,warned=false;
function loadVoices(){try{const vs=speechSynthesis.getVoices();zhVoices=vs.filter(v=>/^zh/i.test(v.lang)&&!/HK|TW|yue/i.test(v.lang));const q=v=>/natural|online|google|xiaoxiao|tingting|yunxi|meijia/i.test(v.name);zhVoices.sort((a,b)=>(/CN/i.test(b.lang)-/CN/i.test(a.lang))||(q(b)-q(a)))}catch(e){}}
if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
const clean=t=>String(t).replace(/\s+/g,'').replace(/[A-Za-zéèàçÉ—]+/g,'');
function sayAsync(text,{slow=false,pitch=1,voice=0}={}){
 const t=clean(text);if(!t)return Promise.resolve();
 return new Promise(res=>{
  if(zhVoices.length){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=zhVoices[Math.min(voice,zhVoices.length-1)];u.lang=u.voice.lang;u.rate=S.set.rate*(slow?0.6:1);u.pitch=pitch;u.onend=u.onerror=()=>res();speechSynthesis.speak(u);return}catch(e){}}
  if(tts){tts.speak(t,{language:'zh-CN',rate:Math.max(0.7,Math.min(1.5,S.set.rate*(slow?0.75:1))),voice:voice?'glassy':'buttery'}).then(res,res);return}
  if('speechSynthesis' in window){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='zh-CN';u.rate=S.set.rate*(slow?0.6:1);u.onend=u.onerror=()=>res();speechSynthesis.speak(u)}catch(e){res()}}else res();
  if(!warned){warned=true;toast("Aucune voix chinoise détectée : installe la langue « Chinois (simplifié) » dans les réglages de ton appareil pour un son de qualité.",6000)}
 });
}
const say=(t,o)=>{sayAsync(t,o)};
let actx=null;
function tone(seq,type='sine',vol=.16){if(!S.set.sfx)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const now=actx.currentTime;seq.forEach(([f,t,d])=>{const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.0001,now+t);g.gain.exponentialRampToValueAtTime(vol,now+t+.02);g.gain.exponentialRampToValueAtTime(0.0001,now+t+d);o.connect(g).connect(actx.destination);o.start(now+t);o.stop(now+t+d+.05)})}catch(e){}}
const sfx=good=>good?tone([[660,0,.15],[880,.09,.2]]):tone([[220,0,.18],[175,.1,.22]],'square',.05);
const fanfare=()=>tone([[523,0,.18],[659,.12,.18],[784,.24,.18],[1047,.36,.4]]);

/* ================= Pinyin ================= */
const TM={a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù','ü':'ǖǘǚǜ'};
const MARK={};for(const [b,s] of Object.entries(TM))[...s].forEach((c,i)=>MARK[c]=[b,i+1]);
const V='aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ';
const SYL=new RegExp(`((?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[${V}]+(?:ng(?![${V}])|n(?![${V}])|r(?![${V}]))?)`,'gi');
function splitPy(p){const out=[];let last=0,m;SYL.lastIndex=0;while((m=SYL.exec(p))){if(m.index>last)out.push({sep:p.slice(last,m.index)});out.push({s:m[0],t:toneOf(m[0])});last=m.index+m[0].length}if(last<p.length)out.push({sep:p.slice(last)});return out}
function toneOf(s){for(const c of s.toLowerCase())if(MARK[c])return MARK[c][1];return 5}
const sylls=p=>splitPy(p).filter(x=>x.s);
function pyHTML(p){if(!S.set.col)return esc(p);return splitPy(p).map(x=>x.s?`<span class="t${x.t}">${esc(x.s)}</span>`:esc(x.sep)).join('')}
function hzHTML(h,p){const hs=[...h];const sy=sylls(p);const nh=hs.filter(isHan).length;if(!S.set.col||nh!==sy.length)return esc(h);let k=0;return hs.map(c=>isHan(c)?`<span class="t${sy[k++].t}">${esc(c)}</span>`:esc(c)).join('')}
function setTone(s,t){let out='';let done=false;for(const c of s){if(MARK[c]&&!done){out+=TM[MARK[c][0]][t-1];done=true}else out+=c}return out}
function variants(p,n=3){const parts=splitPy(p);const idx=parts.map((x,i)=>x.s&&x.t<5?i:-1).filter(i=>i>=0);if(!idx.length)return[];const set=new Set([p]);let tries=0;while(set.size<n+1&&tries++<60){const cp=parts.map(x=>({...x}));const k=shuffle(idx).slice(0,1+Math.floor(Math.random()*idx.length));for(const i of k){let t;do{t=1+Math.floor(Math.random()*4)}while(t===cp[i].t);cp[i].s=setTone(cp[i].s,t)}set.add(cp.map(x=>x.s||x.sep).join(''))}set.delete(p);return[...set].slice(0,n)}
const strip=s=>{let o='';for(const c of s.toLowerCase())o+=MARK[c]?MARK[c][0]:c;return o.replace(/v/g,'ü').replace(/[^a-zü]/g,'')};
const plain=s=>{let o='';for(const c of s.toLowerCase())o+=MARK[c]?MARK[c][0]:c;return o.replace(/[^a-zü ]/g,'')};
function numbered(p){return splitPy(p).filter(x=>x.s).map(x=>strip(x.s)+(x.t<5?x.t:'')).join('')}
function checkPy(input,target){const inp=input.trim().toLowerCase().replace(/v/g,'ü');if(!inp)return 0;const tb=strip(target);let ibase='';for(const c of inp)ibase+=MARK[c]?MARK[c][0]:c;ibase=ibase.replace(/[^a-zü]/g,'');if(ibase!==tb)return 0;const hasTone=/[1-5]/.test(inp)||[...inp].some(c=>MARK[c]);if(!hasTone)return 1;let tn;if(/[1-5]/.test(inp))tn=inp.replace(/[^a-zü1-4]/g,'');else tn=numbered(inp);return tn===numbered(target)?2:1}
const toks=s=>s.split(' ').filter(Boolean);
function sentHTML(s,{link=true}={}){return toks(s).map(t=>link&&W[t]?`<span class="wl" data-act="word" data-h="${esc(t)}">${esc(t)}</span>`:esc(t)).join('')}

/* ================= Répétition espacée ================= */
function grade(h,q){const now=Date.now();const s=S.srs[h]||{iv:0,ef:2.5,due:0,n:0,l:0};if(q===0){s.l++;s.n=0;s.iv=0;s.ef=Math.max(1.3,s.ef-0.2);s.due=now+10*60000}else{s.n++;if(s.n===1)s.iv=1;else if(s.n===2)s.iv=q===3?4:3;else s.iv=Math.max(s.iv+1,Math.round(s.iv*s.ef*(q===1?0.6:q===3?1.3:1)));if(q===1)s.ef=Math.max(1.3,s.ef-0.15);if(q===3)s.ef=Math.min(3,s.ef+0.15);s.due=now+s.iv*DAY-3*3600000}S.srs[h]=s}
const learned=()=>Object.keys(S.srs).filter(h=>W[h]);
const dueList=()=>learned().filter(h=>S.srs[h].due<=Date.now()).sort((a,b)=>S.srs[a].due-S.srs[b].due);
const mastered=()=>learned().filter(h=>S.srs[h].iv>=21);
const knownChars=()=>{const s=new Set();for(const h of learned())if(S.srs[h].iv>=3)for(const c of h)if(isHan(c))s.add(c);return s};
function status(h){const s=S.srs[h];if(!s)return['new','Nouveau'];if(s.iv>=21)return['mast','Maîtrisé'];if(s.iv>=3)return['known','Connu'];return['learn','En cours']}

/* ================= XP, séries, niveaux, quêtes, badges ================= */
const need=L=>Math.round(100*Math.pow(L-1,1.5));
const level=(xp=S.xp)=>{let L=1;while(need(L+1)<=xp)L++;return L};
const TITLES=['新手 Débutant','学徒 Apprenti','学生 Étudiant','旅人 Voyageur','能手 Habile','高手 Expert','大师 Maître'];
const title=()=>TITLES[Math.min(TITLES.length-1,Math.floor((level()-1)/4))];
const active=k=>(S.days[k]>0)||S.frozen[k];
function streak(){let n=0;const d=new Date();if(!active(dkey(d)))d.setDate(d.getDate()-1);while(active(dkey(d))){n++;d.setDate(d.getDate()-1)}return n}
function applyFreeze(){const today=dkey();if(S.lastSeen===today)return;const d=new Date();d.setDate(d.getDate()-1);const missed=[];let guard=0;while(!active(dkey(d))&&guard++<10){missed.push(dkey(d));d.setDate(d.getDate()-1)}if(missed.length&&guard<10&&Object.keys(S.days).length&&S.freeze>=missed.length){missed.forEach(k=>S.frozen[k]=1);S.freeze-=missed.length;setTimeout(()=>toast(`Protection de série utilisée : ta série de ${streak()} jours est sauvée !`,4500),1200)}S.lastSeen=today;save()}
const todayXP=()=>S.days[dkey()]||0;
function addXP(n){S.xp+=n;const k=dkey();S.days[k]=(S.days[k]||0)+n;quest('xp',n);if(todayXP()>=S.set.goal&&S.goalDay!==k){S.goalDay=k;setTimeout(()=>{toast('Objectif du jour atteint ! 太棒了 !');fanfare()},500)}}
const QPOOL=[['xp','Gagner {n} XP',[40,60,80]],['lesson','Terminer {n} leçon(s)',[1,2]],['review','Réviser {n} mots',[10,15]],['perfect','Faire {n} session sans faute',[1]],['write','Tracer {n} caractères',[3,5]],['listen','Écouter {n} dialogue ou histoire',[1]],['speak','Prononcer {n} phrases',[4,6]],['words','Apprendre {n} mots nouveaux',[5,10]]];
function seedRand(str){let h=2166136261;for(const c of str)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return((h^=h>>>16)>>>0)/4294967296}}
function quests(){const k=dkey();if(!S.quests||S.quests.day!==k){const r=seedRand(k);const pool=QPOOL.slice();const list=[];while(list.length<3){const i=Math.floor(r()*pool.length);const [id,label,ns]=pool.splice(i,1)[0];const n=ns[Math.floor(r()*ns.length)];list.push({id,label:label.replace('{n}',n),goal:n,prog:0})}S.quests={day:k,list,claimed:false}}return S.quests}
function quest(id,n=1){const q=quests();for(const x of q.list)if(x.id===id&&x.prog<x.goal){x.prog=Math.min(x.goal,x.prog+n);if(x.prog>=x.goal)setTimeout(()=>toast(`Quête accomplie : ${x.label}`),700)}}
const questsDone=()=>quests().list.every(x=>x.prog>=x.goal);
const unitDone=id=>(S.units[id]?.t||0)>=80;
const BADGES=[
 ['first','一','Premier pas','Terminer une première leçon',()=>S.st.sessions>=1],
 ['perfect','满','Sans faute','Réussir une session à 100 %',()=>S.st.perfect>=1],
 ['s3','三','3 jours','Série de 3 jours',()=>streak()>=3],
 ['s7','七','Une semaine','Série de 7 jours',()=>streak()>=7],
 ['s30','月','Un mois','Série de 30 jours',()=>streak()>=30],
 ['w50','词','50 mots','Apprendre 50 mots',()=>learned().length>=50],
 ['w150','书','150 mots','Apprendre 150 mots',()=>learned().length>=150],
 ['w300','典','300 mots','Apprendre 300 mots',()=>learned().length>=300],
 ['m100','精','100 maîtrisés','100 mots à plus de 21 jours d\'intervalle',()=>mastered().length>=100],
 ['tones','声','Oreille fine','9/10 à l\'entraînement des tons',()=>S.tones>=9],
 ['write','笔','Calligraphe','Tracer 30 caractères',()=>S.st.written>=30],
 ['talk','聊','Bavard','Discuter avec 小李 (10 messages)',()=>S.st.talks>=10],
 ['reader','读','Lecteur','Lire 5 histoires',()=>Object.keys(S.stories).length>=5],
 ['chest','宝','Chasseur de trésors','Ouvrir 5 coffres',()=>S.chests>=5],
 ['u5','五','5 unités','Valider 5 unités',()=>UNITS.filter(u=>unitDone(u.id)).length>=5],
 ['u10','十','10 unités','Valider 10 unités',()=>UNITS.filter(u=>unitDone(u.id)).length>=10],
 ['u20','完','Parcours complet','Valider les 20 unités',()=>UNITS.filter(u=>unitDone(u.id)).length>=20],
 ['exam','A2','Niveau A2','80 % à l\'examen blanc A2',()=>S.st.exam>=80]
];
function checkBadges(){const got=[];for(const [id,hz,name,,fn] of BADGES){if(!S.badges[id]&&fn()){S.badges[id]=dkey();got.push([hz,name])}}if(got.length){save();got.forEach((g,i)=>setTimeout(()=>toast(`Nouveau sceau obtenu : « ${g[1]} » ${g[0]}`),1200+i*2600))}}
function a2(){const lw=learned().filter(h=>S.srs[h].iv>=3).length/WORDS.length;const ud=UNITS.filter(u=>unitDone(u.id)).length/UNITS.length;const gd=UNITS.filter(u=>S.units[u.id]?.g).length/UNITS.length;const dd=(UNITS.filter(u=>S.units[u.id]?.d).length+Object.keys(S.stories).length)/(UNITS.length+STORIES.length);const ex=Math.min(1,S.st.exam/80);return{lw,ud,gd,dd,ex,total:Math.round(100*(lw*.4+ud*.25+gd*.1+dd*.1+ex*.15))}}

/* ================= UI commune ================= */
let toastT;function toast(m,ms=2600){let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>t.style.display='none',ms)}
function modal(html,cls=''){const m=document.createElement('div');m.className='modal '+cls;m.innerHTML=`<div class="card mbox" role="dialog" aria-modal="true">${html}</div>`;document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-close]'))m.remove()});return m}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.className='confetti';document.body.appendChild(c);const W2=c.width=innerWidth,H=c.height=innerHeight;const x=c.getContext('2d');const cols=['#c8251d','#f2b631','#ff7b72','#ffd84a','#2457c5','#ffffff'];const P=Array.from({length:140},()=>({x:W2/2+(Math.random()-.5)*120,y:H*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+4,c:pick(cols),a:Math.random()*6,va:(Math.random()-.5)*.3}));let f=0;(function loop(){x.clearRect(0,0,W2,H);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.99;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()}if(++f<120)requestAnimationFrame(loop);else c.remove()})()}
const NAV=[['accueil','家','Accueil'],['parcours','路','Parcours'],['reviser','复','Réviser'],['histoires','读','Histoires'],['tons','声','Tons & pinyin'],['caracteres','字','Caractères'],['grammaire','法','Grammaire'],['dialogues','话','Dialogues'],['parler','说','Parler'],['lexique','典','Dictionnaire'],['guide','旅','Guide Chine'],['profil','我','Progrès']];
const TABS=[['accueil','家','Accueil'],['parcours','路','Parcours'],['reviser','复','Réviser'],['pratique','练','Pratiquer'],['profil','我','Progrès']];
function updateTop(){$('#streak').textContent=streak();$('#xp').textContent=S.xp;$('#lvl').textContent=level();$('#frz').textContent=S.freeze;const r=route.cur||'accueil';const base=r.split('-')[0];const map={unite:'parcours',dialogue:'dialogues',cartes:'reviser',examen:'accueil',histoire:'histoires'};const act=map[base]||base;const dn=dueList().length;
 $('#nav').innerHTML=NAV.map(([k,ic,l])=>`<a href="#${k}" class="${act===k?'on':''}"><span class="ic">${ic}</span>${l}${k==='reviser'&&dn?`<em class="badge-n">${dn}</em>`:''}</a>`).join('');
 const pr=['tons','caracteres','grammaire','dialogues','parler','pratique','histoires','lexique','guide'];
 $('#tabbar').innerHTML=TABS.map(([k,ic,l])=>`<a href="#${k}" class="${(act===k||(k==='pratique'&&pr.includes(act)))?'on':''}"><span class="ic">${ic}</span>${l}</a>`).join('');
 $('#sidemini').innerHTML=`<b>${esc(title())}</b><br>${learned().length} mots · ${dn} à réviser`}

/* ================= Navigation ================= */
let inSession=false,dlgPlaying=false;
const ROUTES={};
function route(){inSession=false;document.body.classList.remove('insess');dlgPlaying=false;try{speechSynthesis.cancel()}catch(e){}const h=(location.hash||'#accueil').slice(1);route.cur=h;if(!S.onb){route.cur='bienvenue';document.body.classList.add('insess');ROUTES.bienvenue();updateTop();return}const [base,...args]=h.split('-');(ROUTES[base]||ROUTES.accueil)(...args);updateTop();window.scrollTo(0,0)}
window.addEventListener('hashchange',route);
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h};

/* ================= Étapes d'unité ================= */
function unitSteps(id){const u=S.units[id]||{};const parts=PARTS(id);const st=[];parts.forEach((p,i)=>st.push({k:'l'+i,ic:'词',label:parts.length>1?`Mots nouveaux ${i+1}/${parts.length}`:'Mots nouveaux',sub:p.map(w=>w.h).join(' '),done:!!(u.l&&u.l[i]),act:'lesson',i}));st.push({k:'g',ic:'法',label:'Grammaire',sub:UNITS[id-1].g.map(g=>GRAMMAR[g].t).join(' · '),done:!!u.g,act:'grammar'});st.push({k:'d',ic:'话',label:'Dialogue',sub:DIALOGUES[UNITS[id-1].d].t,done:!!u.d,act:'dialogue'});(STORY_OF[id]||[]).forEach(si=>st.push({k:'s'+si,ic:'读',label:'Histoire',sub:STORIES[si].t,done:S.stories[si]!==undefined,act:'story',si}));st.push({k:'t',ic:'考',label:'Test de l\'unité',sub:u.t?`Meilleur score : ${u.t} %`:'80 % pour le sceau',done:(u.t||0)>=80,act:'test'});return st}
function nextStep(){for(const u of UNITS){const st=unitSteps(u.id);const s=st.find(x=>!x.done);if(s)return{u,s}}return null}
function startStep(id,s){if(s.act==='lesson')startLesson(id,s.i);else if(s.act==='grammar')go('grammaire-'+UNITS[id-1].g[0]+'-'+id);else if(s.act==='dialogue')go('dialogue-'+UNITS[id-1].d);else if(s.act==='story')go('histoire-'+s.si);else startTest(id)}
const nextBtn=uid=>{const st=unitSteps(uid);const s=st.find(x=>!x.done);return s?`<button class="btn" data-act="step" data-u="${uid}" data-i="${st.indexOf(s)}">Suite : ${esc(s.label)}</button>`:(UNITS[uid]?`<a class="btn" href="#unite-${uid+1}">Unité ${uid+1}</a>`:'')};

/* ================= Accueil des nouveaux ================= */
let onb={step:0,why:'',goal:50};
ROUTES.bienvenue=()=>{
 const s=onb.step;const dots=`<div class="dots">${[0,1,2,3].map(i=>`<i class="${i<=s?'on':''}"></i>`).join('')}</div>`;let body='';
 if(s===0)body=`${MASCOT(130,'happy')}<h1>你好！Je suis 小印 Xiǎo Yìn.</h1><p class="sub">Je vais t'accompagner jusqu'au niveau A2 : parler, comprendre et lire le chinois du quotidien. 10 minutes par jour suffisent.</p><button class="btn big" data-act="onb" data-v="next">C'est parti</button>`;
 if(s===1)body=`<h1>Pourquoi apprends-tu le chinois ?</h1><p class="sub">小李, ton tuteur, adaptera ses conversations.</p><div class="choice">${[['voyage','旅','Pour voyager en Chine'],['travail','工','Pour le travail'],['culture','文','Par passion pour la culture'],['famille','家','Pour ma famille ou mes amis'],['defi','脑','Pour le défi intellectuel']].map(([k,i,l])=>`<button class="card tile" data-act="onb" data-v="why" data-k="${k}"><span class="ic">${i}</span><div><b>${l}</b></div></button>`).join('')}</div>`;
 if(s===2)body=`<h1>Ton objectif quotidien</h1><p class="sub">Tu pourras le changer à tout moment.</p><div class="choice">${[[20,'5 min','Détente'],[50,'10 min','Régulier'],[100,'20 min','Sérieux'],[150,'30 min','Intensif']].map(([g,t,l])=>`<button class="card tile" data-act="onb" data-v="goal" data-g="${g}"><span class="ic" style="font:800 15px Figtree">${t}</span><div><b>${l}</b><span>${g} XP par jour</span></div></button>`).join('')}</div>`;
 if(s===3)body=`<h1>Quel est ton niveau ?</h1><p class="sub">Tu connais peut-être déjà quelques mots.</p><div class="choice"><button class="card tile" data-act="onb" data-v="zero"><span class="ic">零</span><div><b>Je pars de zéro</b><span>On commence par les tons et 你好.</span></div></button><button class="card tile" data-act="onb" data-v="place"><span class="ic">测</span><div><b>Je connais quelques mots</b><span>Test de niveau de 3 minutes pour sauter ce que tu sais déjà.</span></div></button></div>`;
 VIEW().innerHTML=`<div class="wrap onb">${dots}${body}</div>`;
};
function finishOnb(){S.onb=true;S.why=onb.why;S.set.goal=onb.goal;save()}
function placement(){const us=[1,2,3,4,6,7,9,11,13,16];const items=[];for(const u of us)for(const w of shuffle(UW[u]).slice(0,2))items.push({type:pick(['h2f','listen']),w,nosrs:true,pu:u});runSession('Test de niveau',items,(pct,s)=>{const wrong={};s.items.forEach(it=>{if(it._wrong)wrong[it.pu]=1});let start=1;for(const u of us){if(wrong[u])break;start=us[us.indexOf(u)+1]||20}for(let id=1;id<start;id++){S.units[id]={l:PARTS(id).map(()=>true),g:true,d:true,t:80,placed:true};UW[id].forEach((w,i)=>{if(!S.srs[w.h])S.srs[w.h]={iv:2,ef:2.5,due:Date.now()+(i%4)*DAY,n:1,l:0}})}finishOnb();return{hz:'测',title:start>1?`Tu commences à l'unité ${start} !`:'On commence au début !',msg:start>1?`Les unités 1 à ${start-1} sont validées et leurs mots ajoutés à tes révisions des prochains jours.`:'Pas de souci : le parcours est fait pour partir de zéro.',next:`<a class="btn" href="#parcours">Voir mon parcours</a>`}},{noRetry:true,kind:'placement'})}

/* ================= Accueil ================= */
function goalRing(){const g=Math.min(1,todayXP()/S.set.goal);const C=2*Math.PI*34;return `<svg width="92" height="92" viewBox="0 0 80 80" class="ring" role="img" aria-label="Objectif ${todayXP()} sur ${S.set.goal} XP"><circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="8"/><circle cx="40" cy="40" r="34" fill="none" stroke="#f2b631" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-g)}" transform="rotate(-90 40 40)"/><text x="40" y="39" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${todayXP()}</text><text x="40" y="52" text-anchor="middle" font-size="9" fill="#fff" opacity=".85">/ ${S.set.goal} XP</text></svg>`}
function weekDots(){const L=['D','L','M','M','J','V','S'];const d=new Date();d.setDate(d.getDate()-6);let h='';for(let i=0;i<7;i++){const k=dkey(d);h+=`<span class="wd ${S.days[k]>0?'on':S.frozen[k]?'fz':''} ${i===6?'now':''}"><i></i>${L[d.getDay()]}</span>`;d.setDate(d.getDate()+1)}return h}
const CHEST=open=>`<svg width="44" height="40" viewBox="0 0 44 40" aria-hidden="true"><rect x="4" y="16" width="36" height="20" rx="3" fill="#b5651d"/><rect x="4" y="16" width="36" height="5" fill="#8b4a12"/>${open?'<path d="M4 16 L10 4 H34 L40 16Z" fill="#d98a3a"/><circle cx="22" cy="12" r="5" fill="#f2b631"/>':'<path d="M4 16 Q22 2 40 16Z" fill="#d98a3a"/>'}<rect x="19" y="14" width="6" height="9" rx="1" fill="#f2b631"/></svg>`;
function questCard(){const q=quests();const done=questsDone();return `<section class="card quests"><div class="row" style="justify-content:space-between"><h3>Quêtes du jour</h3><span class="mute" style="font-size:13px">nouvelles à minuit</span></div>${q.list.map(x=>`<div class="qrow"><div class="qlbl">${x.prog>=x.goal?'✓ ':''}${esc(x.label)}</div><div class="bar"><i style="width:${x.prog/x.goal*100}%"></i></div><span class="mute qn">${x.prog}/${x.goal}</span></div>`).join('')}<button class="chest ${done&&!q.claimed?'ready':''}" data-act="chest" ${done&&!q.claimed?'':'disabled'}>${CHEST(q.claimed)}<span>${q.claimed?'Coffre ouvert, à demain !':done?'Ouvrir le coffre !':'Termine les 3 quêtes pour ouvrir le coffre'}</span></button></section>`}
function tiles(){const T=[['histoires','读','Histoires',`${STORIES.length} récits à lire et écouter`],['tons','声','Tons et pinyin','Entendre et reproduire les 4 tons'],['caracteres','字','Caractères','Ordre des traits, radicaux, écriture'],['grammaire','法','Grammaire',`${GKEYS.length} points expliqués en français`],['dialogues','话','Dialogues','20 scènes de la vie en Chine'],['parler','说','Parler avec 小李','Tuteur IA et prononciation'],['lexique','典','Dictionnaire',`${WORDS.length} mots avec exemples`],['guide','旅','Guide de survie','Phrases utiles et culture chinoise'],['cartes','卡','Flashcards','Révision express'],['examen','考','Examen blanc A2','30 questions, tout le programme']];return `<div class="grid">${T.map(([k,ic,t,s])=>`<a class="card tile" href="#${k}"><span class="ic">${ic}</span><div><b>${t}</b><span>${s}</span></div></a>`).join('')}</div>`}
ROUTES.accueil=()=>{
 const ns=nextStep();const due=dueList().length;const A=a2();
 const pool=learned().length?learned().map(h=>W[h]):UW[ns?ns.u.id:1];const wd=pool[Math.floor(Date.now()/DAY)%pool.length];const ex=EX[wd.h];
 const cu=ns?ns.u.id:20;const cult=CULTURE[cu];const hr=new Date().getHours();const hello=hr<11?'早上好！':hr<18?'你好！':'晚上好！';
 VIEW().innerHTML=`<div class="wrap">
 <div class="hero">
  <section class="today">
   <div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap"><div><div class="hz" style="font-size:20px;opacity:.9">${hello}</div><h1>${ns?`Unité ${ns.u.id} · ${esc(ns.u.t)}`:'Parcours terminé, bravo !'}</h1></div>${goalRing()}</div>
   <p style="margin:0;opacity:.92">${ns?`Prochaine étape : <b>${esc(ns.s.label)}</b> — <span>${esc(ns.s.sub)}</span>`:'Passe l\'examen blanc et entretiens tes mots en révision.'}</p>
   <div class="row">${ns?`<button class="btn big" data-act="next">Continuer</button>`:`<a class="btn big" href="#examen">Examen blanc</a>`}${due?`<a class="btn gold" href="#reviser">Réviser ${due} mot${due>1?'s':''}</a>`:''}</div>
  </section>
  <section class="card streakc"><div class="row" style="justify-content:space-between"><div><div class="big-n"><span class="flame">火</span>${streak()}</div><div class="mute">jour${streak()>1?'s':''} de suite</div></div><div class="frz" title="Protections de série"><span>冰</span><b>${S.freeze}</b><small>protection${S.freeze>1?'s':''}</small></div></div><div class="week">${weekDots()}</div><p class="mute" style="font-size:13px;margin:10px 0 0">Les coffres des quêtes donnent des protections : elles sauvent ta série si tu rates un jour.</p></section>
 </div>
 ${PWA&&!standalone()?`<section class="card installc"><span class="lbl">Astuce</span><b>Installe Mandarin A2 sur ton écran d'accueil</b> pour l'ouvrir comme une appli, en plein écran et même hors ligne. ${installEvt?`<button class="btn sm" data-act="pwainstall">Installer</button>`:`<a href="#profil">Voir comment</a>`}</section>`:''}
 <div class="two">${questCard()}
  <section class="card wod"><div class="row" style="justify-content:space-between"><h3>Mot du jour</h3>${audioBtn(wd.h)}</div><button class="wodw" data-act="word" data-h="${esc(wd.h)}"><span class="hz">${hzHTML(wd.h,wd.p)}</span><span><span class="py">${pyHTML(wd.p)}</span><br><b>${esc(wd.f)}</b></span></button>${ex?`<div class="exl"><span class="zh">${sentHTML(ex.s)}</span><div class="mute" style="font-size:14px">${esc(ex.f)}</div></div>`:''}</section>
 </div>
 <section class="card a2c"><div class="row" style="justify-content:space-between"><h3>Vers le niveau A2</h3><b style="font-size:22px">${A.total} %</b></div><div class="a2"><i style="width:${A.total}%"></i></div><p class="mute" style="font-size:14px;margin:8px 0 0">${learned().length} / ${WORDS.length} mots appris · ${UNITS.filter(u=>unitDone(u.id)).length} / 20 unités validées · ${mastered().length} mots maîtrisés · niveau ${level()} (${esc(title())})</p></section>
 ${cult?`<section class="card culture"><span class="lbl">Le saviez-vous ? · Unité ${cu}</span><h3>${esc(cult[0])}</h3><p style="margin:0">${esc(cult[1])}</p></section>`:''}
 <h2>S'entraîner</h2>${tiles()}</div>`;
};
ROUTES.pratique=()=>{VIEW().innerHTML=`<div class="wrap"><h1>Pratiquer</h1><p class="sub">Chaque compétence a son atelier. Un peu de chaque, chaque jour.</p>${tiles()}</div>`};

/* ================= Parcours ================= */
ROUTES.parcours=()=>{
 const ns=nextStep();let gi=0;
 VIEW().innerHTML=`<div class="wrap"><h1>Le parcours</h1><p class="sub">20 unités du « 你好 » au niveau A2. Touche une étape pour la lancer. Chaque test réussi appose le sceau de l'unité.</p>
 <div class="map">${UNITS.map(u=>{const st=unitSteps(u.id);const d=st.filter(x=>x.done).length;const done=unitDone(u.id);
  return `<a class="ubanner ${done?'done':''}" href="#unite-${u.id}"><div><span class="lbl">Unité ${u.id}</span><b>${esc(u.t)}</b><span class="s">${esc(u.s)}</span></div><span class="seal ${done?'on':''}">${done?u.id:d+'/'+st.length}</span></a>
  <div class="nodes">${st.map((s,i)=>{const cur=ns&&ns.u.id===u.id&&ns.s.k===s.k;const x=Math.round(Math.sin((gi++)*0.85)*78);return `<div class="nodew" style="--x:${x}px">${cur?'<span class="bubble">Commencer</span>':''}<button class="node ${s.done?'done':''} ${cur?'cur':''}" data-act="step" data-u="${u.id}" data-i="${i}" aria-label="${esc(s.label)}"><span>${s.done&&s.act!=='test'?'✓':s.ic}</span></button><span class="nl">${esc(s.label)}</span></div>`}).join('')}</div>`}).join('')}</div></div>`;
 const el=$('.node.cur');if(el)setTimeout(()=>el.scrollIntoView({block:'center',behavior:'smooth'}),150);
};
ROUTES.unite=(n)=>{
 const id=+n;const u=UNITS[id-1];if(!u)return go('parcours');const st=unitSteps(id);const c=CULTURE[id];
 VIEW().innerHTML=`<div class="wrap"><a href="#parcours" class="back">← Parcours</a><h1>Unité ${id} : ${esc(u.t)}</h1><p class="sub">${esc(u.s)}</p>
 <div class="steps">${st.map((s,i)=>`<button class="card step ${s.done?'ok':''}" data-act="step" data-u="${id}" data-i="${i}"><span class="sic">${s.ic}</span><span class="mute" style="font-size:13px;font-weight:700">Étape ${i+1}${s.done?' · ✓':''}</span><b>${esc(s.label)}</b><span class="mute hz" style="font-size:15px;font-weight:500">${esc(s.sub)}</span></button>`).join('')}</div>
 ${c?`<section class="card culture" style="margin-top:18px"><span class="lbl">Culture</span><h3>${esc(c[0])}</h3><p style="margin:0">${esc(c[1])}</p></section>`:''}
 <h2>Vocabulaire de l'unité</h2>${wordTable(UW[id])}</div>`;
};
function wordTable(ws){return `<div class="wlist">${ws.map(w=>{const [sc,sl]=status(w.h);return `<button class="wrow" data-act="word" data-h="${esc(w.h)}"><span class="hz">${hzHTML(w.h,w.p)}</span><span class="wmid"><span class="py">${pyHTML(w.p)}</span><span>${esc(w.f)}</span></span>${S.fav[w.h]?'<span class="favd">★</span>':''}<span class="st ${sc}">${sl}</span></button>`}).join('')}</div>`}

/* --- Fiche mot --- */
function openWord(h){const w=W[h];if(!w)return;$$('.modal.sheet').forEach(m=>m.remove());const ex=EX[h];const cs=[...h].filter(isHan);const s=S.srs[h];const [sc,sl]=status(h);const rel=WORDS.filter(x=>x!==w&&[...x.h].some(c=>cs.includes(c))).slice(0,6);
 modal(`<button class="x mx" data-close aria-label="Fermer">×</button><div class="tzrow n${cs.length}" id="wm-chars">${cs.map((c,i)=>`<div class="tzg" data-act="wmanim" data-i="${i}" data-c="${esc(c)}"><span class="c">${esc(c)}</span></div>`).join('')}</div>
 <div class="row" style="justify-content:center;margin-top:12px"><span class="py" style="font-size:26px">${pyHTML(w.p)}</span>${audioBtn(h)}${slowBtn(h)}</div><div style="font-size:21px;font-weight:800;margin:4px 0 6px">${esc(w.f)}</div>
 <div class="row" style="justify-content:center;gap:8px"><span class="st ${sc}">${sl}</span>${s?`<span class="mute" style="font-size:13px">révision : ${s.due<=Date.now()?'maintenant':new Date(s.due).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}</span>`:''}<a class="mute" style="font-size:13px" href="#unite-${w.u}" data-close>Unité ${w.u}</a></div>
 ${ex?`<div class="exbox">${audioBtn(ex.s)}<div style="text-align:left"><div class="zh">${esc(ex.s.replace(/ /g,''))}</div><div class="py">${pyHTML(ex.p)}</div><div>${esc(ex.f)}</div></div></div>`:''}
 ${rel.length?`<div style="text-align:left"><h3 style="margin-top:14px">Mots de la même famille</h3><div class="chips">${rel.map(r=>`<button class="chip" data-act="word" data-h="${esc(r.h)}"><span class="hz">${esc(r.h)}</span>${esc(r.f)}</button>`).join('')}</div></div>`:''}
 <div id="wm-ai" class="aibox" hidden></div>
 <div class="row" style="justify-content:center;margin-top:16px"><button class="btn ghost sm favb ${S.fav[h]?'on':''}" data-act="fav" data-h="${esc(h)}">${ICON_STAR(S.fav[h])} ${S.fav[h]?'Favori':'Favori ?'}</button><button class="btn ghost sm" data-act="wmanim" data-i="all">Ordre des traits</button>${sample?`<button class="btn ghost sm" data-act="askword" data-h="${esc(h)}">Demander à 小李</button>`:''}</div>`,'sheet');
 if(S.set.auto)say(h);
}
async function askAI(prompt,box){if(!box)return;box.hidden=false;box.innerHTML='<span class="mute">小李 réfléchit…</span>';try{const r=await sample(prompt,{modelTier:'quick',onText:({text})=>{box.textContent=text}});box.textContent=r.text}catch(e){box.textContent=e&&e.code==='rate_limited'?'小李 a besoin d\'une pause, réessaie dans une minute.':'Impossible de joindre 小李 pour le moment.'}}

/* --- Dictionnaire --- */
let lexF={q:'',f:'all',u:0};
ROUTES.lexique=()=>{
 VIEW().innerHTML=`<div class="wrap"><h1>Dictionnaire</h1><p class="sub">Les ${WORDS.length} mots du programme, avec phrase d'exemple, audio et ordre des traits. Cherche en français, en pinyin (sans tons) ou en caractères.</p>
 <input class="inp" id="lq" placeholder="Rechercher : merci, xiexie, 谢…" aria-label="Rechercher un mot" value="${esc(lexF.q)}">
 <div class="chips" style="margin:12px 0">${[['all','Tous'],['learn','En cours'],['known','Connus'],['new','Nouveaux'],['due','À réviser'],['fav','Favoris']].map(([k,l])=>`<button class="chip ${lexF.f===k?'on':''}" data-act="lexf" data-f="${k}">${l}</button>`).join('')}<select class="inp" id="lu" style="width:auto;min-height:44px" aria-label="Unité"><option value="0">Toutes les unités</option>${UNITS.map(u=>`<option value="${u.id}" ${lexF.u===u.id?'selected':''}>Unité ${u.id} · ${esc(u.t)}</option>`).join('')}</select></div>
 <div id="lres"></div></div>`;
 const run=()=>{const raw=lexF.q.trim().toLowerCase();const q=plain(raw).replace(/ /g,'');const now=Date.now();const r=WORDS.filter(w=>{if(lexF.u&&w.u!==lexF.u)return false;const s=S.srs[w.h];if(lexF.f==='learn'&&!(s&&s.iv<3))return false;if(lexF.f==='known'&&!(s&&s.iv>=3))return false;if(lexF.f==='new'&&s)return false;if(lexF.f==='due'&&!(s&&s.due<=now))return false;if(lexF.f==='fav'&&!S.fav[w.h])return false;if(!raw)return true;return w.h.includes(raw)||(q&&plain(w.p).replace(/ /g,'').includes(q))||w.f.toLowerCase().includes(raw)});
  $('#lres').innerHTML=`<p class="mute">${r.length} mot${r.length>1?'s':''}</p>`+(r.length?wordTable(r.slice(0,200)):`<div class="card empty">${MASCOT(70,'sad')}<p>Aucun mot ne correspond.</p></div>`)};
 $('#lq').addEventListener('input',e=>{lexF.q=e.target.value;run()});$('#lu').addEventListener('change',e=>{lexF.u=+e.target.value;run()});run();
};

/* --- Tons --- */
const CONT={1:'M10 18 L90 18',2:'M10 50 L90 14',3:'M10 38 Q40 74 60 66 T90 22',4:'M10 12 L90 66'};
ROUTES.tons=()=>{
 const names=[['1er ton','haut et plat','Comme une note tenue : « mmmmā ».'],['2e ton','montant','Comme une question surprise : « hein ? »'],['3e ton','bas, creusé','Grave, presque grinçant. En phrase, souvent juste « bas ».'],['4e ton','tombant','Sec et net, comme un ordre : « Non ! »']];
 VIEW().innerHTML=`<div class="wrap"><h1>Tons et pinyin</h1><p class="sub">En mandarin, le ton change le sens : mā (maman) n'est pas mǎ (cheval). Le pinyin note la prononciation avec des lettres latines et des accents de ton.</p>
 <div class="row" style="margin-bottom:18px"><button class="btn" data-act="tonedrill">Reconnaître les tons</button><button class="btn ghost" data-act="pairdrill">Paires de tons</button><button class="btn ghost" data-act="dictdrill">Dictée pinyin</button>${S.tones?`<span class="mute">Record : ${S.tones}/10</span>`:''}</div>
 <div class="tones">${names.map((n,i)=>`<div class="card tone"><svg viewBox="0 0 100 80" aria-hidden="true"><g stroke="var(--line)" stroke-width="1">${[10,24,38,52,66].map(y=>`<line x1="4" x2="96" y1="${y}" y2="${y}"/>`).join('')}</g><path d="${CONT[i+1]}" fill="none" stroke="var(--t${i+1})" stroke-width="6" stroke-linecap="round"/></svg><b class="t${i+1}" style="font-size:20px">${n[0]}</b><div class="mute" style="font-size:14px">${n[1]}</div><p style="font-size:14px;margin:6px 0">${n[2]}</p><button class="chip" data-act="say" data-t="${['妈','麻','马','骂'][i]}"><span class="hz">${['妈','麻','马','骂'][i]}</span>${['mā','má','mǎ','mà'][i]}</button></div>`).join('')}</div>
 <p class="mute" style="margin-top:10px">Le <b>ton neutre</b> (sans accent) est court et léger : 吗 ma, 的 de, 妈妈 māma.</p>
 <h2>Écoute les 4 tons</h2>
 <div class="card"><table><tbody>${TONE_SETS.map(([s,cs,fr])=>`<tr><th style="width:60px">${s}</th><td><div class="tonebtns">${cs.map((c,i)=>c?`<button data-act="say" data-t="${c}" class="t${i+1}">${c}<small>${setTone(s,i+1)} · ${esc(fr[i])}</small></button>`:'<span></span>').join('')}</div></td></tr>`).join('')}</tbody></table></div>
 <h2>Les changements de ton</h2>
 <div class="grid">
  <div class="card"><h3>3e + 3e → 2e + 3e</h3><p>Deux 3e tons de suite : le premier devient 2e.</p><button class="chip" data-act="say" data-t="你好"><span class="hz">你好</span>nǐ hǎo → ní hǎo</button></div>
  <div class="card"><h3>不 bù → bú</h3><p>Devant un 4e ton, 不 passe au 2e ton.</p><button class="chip" data-act="say" data-t="不是"><span class="hz">不是</span>bú shì</button></div>
  <div class="card"><h3>一 yī change</h3><p>yí devant un 4e ton, yì devant les autres, yī seul ou en comptant.</p><button class="chip" data-act="say" data-t="一个"><span class="hz">一个</span>yí ge</button> <button class="chip" data-act="say" data-t="一起"><span class="hz">一起</span>yìqǐ</button></div>
 </div>
 <h2>Initiales (consonnes)</h2><p class="mute">Les paires b/p, d/t, g/k se distinguent par le souffle, pas par la voix. Touche pour écouter.</p>
 <div class="grid">${INITIALS.map(([i,c,tip])=>`<button class="card tile" data-act="say" data-t="${c}"><span class="ic" style="font:800 22px Figtree">${i}</span><div><b class="hz">${c} <span class="mute" style="font:400 15px Figtree">${esc(W[c]?.p||'')}</span></b><span>${esc(tip)}</span></div></button>`).join('')}</div>
 <h2>Finales (voyelles)</h2>
 <div class="grid">${FINALS.map(([i,c,tip])=>`<button class="card tile" data-act="say" data-t="${c}"><span class="ic inv" style="font:800 20px Figtree">${i}</span><div><b class="hz">${c}</b><span>${esc(tip)}</span></div></button>`).join('')}</div></div>`;
};

/* --- Caractères --- */
let writer=null;
function hwColors(){const t=document.documentElement.dataset.theme;const dark=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);return{ink:dark?'#f3ece6':'#1b1714',red:dark?'#ff5b4f':'#c8251d',out:dark?'#3a3034':'#e6dad0'}}
let strokesP=null;const loadStrokes=()=>strokesP||(strokesP=fetch('strokes.json').then(r=>r.json()).catch(e=>{strokesP=null;throw e}));
function makeWriter(el,ch,opts={}){if(!window.HanziWriter){el.innerHTML=`<div style="display:grid;place-items:center;height:100%;font:900 120px var(--hz)">${esc(ch)}</div>`;return null}const c=hwColors();const size=el.clientWidth||260;el.innerHTML='';return HanziWriter.create(el,ch,Object.assign({width:size,height:size,padding:14,showOutline:true,strokeColor:c.ink,radicalColor:c.red,outlineColor:c.out,drawingColor:c.red,highlightColor:c.red,strokeAnimationSpeed:1,delayBetweenStrokes:250,charDataLoader:(ch,ok,ko)=>{loadStrokes().then(d=>d[ch]?ok(d[ch]):ko(new Error('absent'))).catch(ko)}},opts))}
const GRIDSVG='<svg class="grid" viewBox="0 0 100 100" preserveAspectRatio="none"><g stroke="var(--redS)" stroke-width=".6" stroke-dasharray="2 2"><line x1="50" y1="0" x2="50" y2="100"/><line x1="0" y1="50" x2="100" y2="50"/><line x1="0" y1="0" x2="100" y2="100"/><line x1="100" y1="0" x2="0" y2="100"/></g></svg>';
let charSel=null;
ROUTES.caracteres=()=>{
 const allC=[];const seen=new Set();for(const w of WORDS)for(const c of w.h)if(isHan(c)&&!seen.has(c)){seen.add(c);allC.push({c,u:w.u})}
 const kc=knownChars();charSel=charSel||allC[0].c;
 VIEW().innerHTML=`<div class="wrap"><h1>Caractères</h1><p class="sub">${allC.length} caractères couvrent tout le vocabulaire A2 (${kc.size} connus). Regarde l'animation, puis trace-les au doigt ou à la souris.</p>
 <div class="hero">
  <div class="writer card"><div class="wbox">${GRIDSVG}<div class="hw" id="hw"></div></div>
   <div class="row" style="justify-content:center"><button class="btn sm" data-act="hwanim">Animer</button><button class="btn sm gold" data-act="hwquiz">M'entraîner</button><button class="btn sm ghost" data-act="say" data-t="${esc(charSel)}" id="hwsay">Écouter</button></div>
   <div id="hwmsg" class="mute" style="text-align:center;min-height:24px"></div></div>
  <div class="card" id="charinfo"></div>
 </div>
 <h2>Choisir un caractère</h2><p class="mute">Bordure verte : caractère connu. Classés par unité.</p>
 <div class="charlist" id="clist">${allC.map(x=>`<button class="hz ${x.c===charSel?'on':''} ${kc.has(x.c)?'k':''}" data-act="pickc" data-c="${esc(x.c)}" title="Unité ${x.u}">${esc(x.c)}</button>`).join('')}</div>
 <h2>Les règles de l'ordre des traits</h2>
 <div class="grid">${[['Horizontal avant vertical','十'],['Diagonale gauche, puis droite','人'],['De haut en bas','三'],['De gauche à droite','你'],['L\'extérieur avant l\'intérieur','月'],['Fermer la boîte en dernier','国 回'],['Le centre avant les côtés','小 水'],['Les points à la fin','我 书']].map(([t,d])=>`<div class="card"><h3>${t}</h3><p class="hz" style="font-weight:500;font-size:24px;margin:0">${d}</p></div>`).join('')}</div>
 <h2>Les radicaux, briques des caractères</h2><p class="mute">Le radical donne un indice sur le sens. 氵 (eau) dans 洗 laver, 游 nager, 汤 soupe…</p>
 <div class="grid">${RADICALS.map(([r,f,p,m,ex])=>`<div class="card tile"><span class="ic">${f}</span><div><b>${esc(m)} <span class="mute" style="font-weight:400">${r} ${p}</span></b><span class="hz" style="font-size:18px;font-weight:500">${ex}</span></div></div>`).join('')}</div></div>`;
 showChar(charSel);
};
function showChar(c){charSel=c;$$('#clist button').forEach(b=>b.classList.toggle('on',b.dataset.c===c));const ws=WORDS.filter(w=>w.h.includes(c)).slice(0,8);const own=W[c];const hs=$('#hwsay');if(hs)hs.dataset.t=c;
 $('#charinfo').innerHTML=`<div class="row"><span class="hz" style="font-size:64px;line-height:1">${esc(c)}</span><div><div class="py" style="font-size:22px">${own?pyHTML(own.p):''}</div><b>${own?esc(own.f):''}</b></div></div><h3 style="margin-top:14px">Mots avec ${esc(c)}</h3>${ws.map(w=>`<button class="ex exb" data-act="word" data-h="${esc(w.h)}"><span class="zh">${hzHTML(w.h,w.p)}</span><span style="text-align:left">${pyHTML(w.p)}<br><span class="mute">${esc(w.f)}</span></span></button>`).join('')}`;
 writer=makeWriter($('#hw'),c);$('#hwmsg').textContent='';if(writer)setTimeout(()=>writer&&writer.animateCharacter(),300)}

/* --- Grammaire --- */
function gBlock(k,open){const g=GRAMMAR[k];return `<details class="card gpt" ${open?'open':''} id="g-${k}"><summary><b>${esc(g.t)}</b> <span class="mute" style="font-weight:400;font-size:14px">· Unité ${gUnit[k]}</span></summary><div class="pattern">${esc(g.p)}</div><p>${esc(g.x)}</p>${g.e.map(e=>`<div class="ex">${audioBtn(e[0])}<div><div class="zh">${sentHTML(e[0])}</div><div class="py">${pyHTML(e[1])}</div><div>${esc(e[2])}</div></div></div>`).join('')}</details>`}
ROUTES.grammaire=(k,uid)=>{
 if(k&&GRAMMAR[k]&&uid){const id=+uid;const u=UNITS[id-1];VIEW().innerHTML=`<div class="wrap"><a href="#unite-${id}" class="back">← Unité ${id}</a><h1>Grammaire de l'unité ${id}</h1><p class="sub">Lis, écoute chaque exemple, puis construis les phrases toi-même.</p>${u.g.map(g=>gBlock(g,true)).join('')}<button class="btn big" data-act="gpractice" data-u="${id}">S'entraîner</button></div>`;return}
 VIEW().innerHTML=`<div class="wrap"><h1>Grammaire</h1><p class="sub">Les ${GKEYS.length} structures essentielles du niveau A2, expliquées simplement en français.</p><input class="inp" id="gsearch" placeholder="Rechercher (了, comparaison, passé…)" aria-label="Rechercher un point de grammaire" style="margin-bottom:16px"><div id="glist">${GKEYS.map(k=>gBlock(k,false)).join('')}</div></div>`;
 $('#gsearch').addEventListener('input',e=>{const q=e.target.value.toLowerCase();$$('#glist details').forEach(d=>{d.style.display=!q||d.textContent.toLowerCase().includes(q)?'':'none'})});
};

/* --- Dialogues & histoires --- */
ROUTES.dialogues=()=>{VIEW().innerHTML=`<div class="wrap"><h1>Dialogues</h1><p class="sub">Des situations réelles : se présenter, commander, prendre un taxi, aller chez le médecin…</p><div class="grid">${UNITS.map(u=>{const d=DIALOGUES[u.d];const done=S.units[u.id]?.d;return `<a class="card tile" href="#dialogue-${u.d}"><span class="ic ${done?'':'out'}">${u.id}</span><div><b>${esc(d.t)}</b><span>Unité ${u.id} · ${d.l.length} répliques${done?' · ✓':''}</span></div></a>`}).join('')}</div></div>`};
function readerHTML(lines,kind,id,spk){return `<div class="row ctl"><button class="btn" data-act="rplay" data-k="${kind}" data-id="${id}">Écouter tout</button><button class="btn ghost sm" data-act="rplay" data-k="${kind}" data-id="${id}" data-slow="1">Lentement</button><span class="row" style="gap:6px"><button class="sw ${S.set.dpy===false?'':'on'}" data-act="dtog" data-k="dpy" aria-label="Pinyin"></button>Pinyin</span><span class="row" style="gap:6px"><button class="sw ${S.set.dfr===false?'':'on'}" data-act="dtog" data-k="dfr" aria-label="Français"></button>Français</span></div>
 <div class="dl ${kind==='s'?'story':''} ${S.set.dpy===false?'hidepy':''} ${S.set.dfr===false?'hidefr':''}" id="dl">${lines.map((l,i)=>{const [who,s,p,f]=kind==='d'?l:[null,...l];return `<div class="ln ${kind==='d'&&spk.indexOf(who)%2?'b':''}">${kind==='d'?`<span class="who">${esc(who)}</span>`:''}<div class="bub" data-act="rline" data-k="${kind}" data-id="${id}" data-i="${i}"><div class="zh">${sentHTML(s)}</div><div class="p">${pyHTML(p)}</div><div class="f">${esc(f)}</div></div></div>`}).join('')}</div>`}
const linesOf=(k,id)=>k==='d'?DIALOGUES[id].l.map(l=>({who:l[0],s:l[1]})):STORIES[id].l.map(l=>({who:'',s:l[0]}));
async function playLines(k,id,slow){const L=linesOf(k,id);const spk=[...new Set(L.map(l=>l.who))];dlgPlaying=true;for(let i=0;i<L.length&&dlgPlaying;i++){$$('.bub').forEach((b,j)=>b.classList.toggle('hl',j===i));const el=$$('.bub')[i];if(el)el.scrollIntoView({block:'nearest',behavior:'smooth'});const b=spk.indexOf(L[i].who)%2;await sayAsync(L[i].s,{slow,pitch:b?0.82:1.12,voice:b});await new Promise(r=>setTimeout(r,350))}$$('.bub').forEach(b=>b.classList.remove('hl'));dlgPlaying=false}
ROUTES.dialogue=(n)=>{
 const id=+n;const d=DIALOGUES[id];if(!d)return go('dialogues');const spk=[...new Set(d.l.map(l=>l[0]))];
 VIEW().innerHTML=`<div class="wrap"><a href="#unite-${id}" class="back">← Unité ${id}</a><h1>${esc(d.t)}</h1><p class="sub">Écoute d'abord sans lire le français. Touche une réplique pour la réentendre, un mot souligné pour sa fiche.</p>${readerHTML(d.l,'d',id,spk)}<div class="row" style="margin-top:22px"><button class="btn gold big" data-act="dlgex" data-d="${id}">Exercices du dialogue</button></div></div>`;
};
ROUTES.histoires=()=>{const ns=nextStep();const cur=ns?ns.u.id:20;VIEW().innerHTML=`<div class="wrap"><h1>Histoires</h1><p class="sub">Des petits récits écrits avec le vocabulaire du parcours. Lis, écoute, touche un mot pour sa fiche, puis réponds aux questions.</p><div class="grid">${STORIES.map((s,i)=>{const done=S.stories[i]!==undefined;const early=s.u>cur;return `<a class="card story-c ${early?'early':''}" href="#histoire-${i}"><span class="lbl">${done?`✓ Lue · ${S.stories[i]} %`:early?`Conseillée après l'unité ${s.u}`:`Niveau unité ${s.u}`}</span><b>${esc(s.t)}</b><span class="hz mute">${esc(s.l[0][0].replace(/ /g,'').slice(0,20))}…</span></a>`}).join('')}</div></div>`};
ROUTES.histoire=(n)=>{const i=+n;const s=STORIES[i];if(!s)return go('histoires');VIEW().innerHTML=`<div class="wrap"><a href="#histoires" class="back">← Histoires</a><h1>${esc(s.t)}</h1><p class="sub">Niveau unité ${s.u} · ${s.l.length} phrases. Masque le français pour te tester.</p>${readerHTML(s.l,'s',i)}<div class="row" style="margin-top:22px"><button class="btn gold big" data-act="storyq" data-i="${i}">Questions de compréhension</button></div></div>`};

/* --- Guide de survie --- */
let guideTab=0;
ROUTES.guide=()=>{const c=PHRASES[guideTab];VIEW().innerHTML=`<div class="wrap"><h1>Guide de survie en Chine</h1><p class="sub">Les phrases qui sauvent, prêtes à écouter. « Montrer » affiche la phrase en grand pour ton interlocuteur.</p>
 <div class="chips tabs">${PHRASES.map((p,i)=>`<button class="chip ${i===guideTab?'on':''}" data-act="gtab" data-i="${i}"><span class="hz">${p[1]}</span>${p[0]}</button>`).join('')}</div>
 <div class="plist">${c[2].map((p,i)=>`<div class="card prow">${audioBtn(p[0])}<div class="pmid"><div class="zh">${sentHTML(p[0])}</div><div class="py">${pyHTML(p[1])}</div><div>${esc(p[2])}</div></div><button class="btn ghost sm" data-act="show" data-c="${guideTab}" data-i="${i}">Montrer</button></div>`).join('')}</div>
 <h2>Culture et savoir-vivre</h2><div class="grid">${Object.entries(CULTURE).map(([u,c])=>`<div class="card culture"><span class="lbl">Unité ${u}</span><h3>${esc(c[0])}</h3><p style="margin:0;font-size:15px">${esc(c[1])}</p></div>`).join('')}</div></div>`};

/* --- Révision --- */
function forecast(){const L=learned();const out=[];const base=new Date();base.setHours(23,59,59,999);for(let i=0;i<7;i++){const end=base.getTime()+i*DAY;const start=i===0?0:end-DAY;out.push(L.filter(h=>S.srs[h].due>start&&S.srs[h].due<=end).length)}return out}
function barChart(vals,labels,hi){const mx=Math.max(1,...vals);return `<div class="fc">${vals.map((n,i)=>`<div class="fcc"><span class="fcn">${n}</span><i style="height:${Math.max(2,Math.round(n/mx*100))}%;${hi&&hi(n)?'background:var(--gold)':''}"></i><span class="mute">${labels[i]}</span></div>`).join('')}</div>`}
ROUTES.reviser=()=>{const due=dueList();const L=learned();const fc=forecast();const days=['Auj.','Dem.'];for(let i=2;i<7;i++)days.push(new Date(Date.now()+i*DAY).toLocaleDateString('fr-FR',{weekday:'short'}));
 VIEW().innerHTML=`<div class="wrap"><h1>Réviser</h1><p class="sub">La répétition espacée te remontre chaque mot juste avant que tu l'oublies : 1 jour, 3 jours, 1 semaine, 1 mois…</p>
 <div class="hero"><section class="today"><div class="big-n">${due.length}</div><div>mot${due.length>1?'s':''} à réviser maintenant</div><div class="row"><button class="btn big" data-act="review" ${due.length?'':'disabled'}>Lancer la révision</button><a class="btn gold" href="#cartes">Flashcards</a></div><button class="linkb" data-act="weak" ${L.length?'':'disabled'}>Entraîner mes mots difficiles →</button></section>
 <section class="card"><h3>Prévisions sur 7 jours</h3>${barChart(fc,days)}</section></div>
 ${!L.length?`<div class="card empty">${MASCOT(80)}<p>Ton deck est vide : lance la première leçon pour le remplir.</p><button class="btn" data-act="next">Commencer</button></div>`:!due.length?`<div class="card empty">${MASCOT(80,'happy')}<h3>Tout est à jour !</h3><p class="mute">Prochaine révision ${nextDue()}. Profite-en pour avancer dans le parcours.</p></div>`:''}
 ${L.length?`<h2>Ton deck (${L.length} mots)</h2>${wordTable(L.sort((a,b)=>S.srs[a].due-S.srs[b].due).slice(0,120).map(h=>W[h]))}`:''}</div>`};
function nextDue(){const L=learned();if(!L.length)return'—';const t=Math.min(...L.map(h=>S.srs[h].due));const h=Math.round((t-Date.now())/3600000);return h<1?'dans moins d\'une heure':h<24?`dans ${h} h`:`dans ${Math.round(h/24)} jour(s)`}
let flashQ=[],flashI=0,flashFlip=false,flashRev=false;
ROUTES.cartes=()=>{flashQ=dueList();if(!flashQ.length)flashQ=shuffle(learned()).slice(0,20);flashI=0;flashFlip=false;inSession=true;document.body.classList.add('insess');renderFlash()};
function renderFlash(){
 if(!flashQ.length){VIEW().innerHTML=`<div class="wrap"><h1>Flashcards</h1><div class="card empty">${MASCOT(80)}<p>Aucun mot appris pour l'instant. Termine une première leçon !</p><button class="btn" data-act="next">Commencer</button></div></div>`;return}
 if(flashI>=flashQ.length){quest('review',flashQ.length);save();checkBadges();VIEW().innerHTML=`<div class="wrap end">${MASCOT(100,'happy')}<h1>Paquet terminé !</h1><p class="sub">${flashQ.length} cartes revues.</p><div class="row" style="justify-content:center"><a class="btn" href="#accueil">Accueil</a><button class="btn ghost" data-act="flashagain">Encore</button></div></div>`;return}
 const w=W[flashQ[flashI]];const ex=EX[w.h];const ivs=[0,1,2,3].map(q=>{const s=S.srs[w.h]||{iv:0,ef:2.5,n:0};if(q===0)return'10 min';const n=s.n+1;const iv=n===1?1:n===2?(q===3?4:3):Math.max(s.iv+1,Math.round(s.iv*s.ef*(q===1?0.6:q===3?1.3:1)));return iv+' j'});
 const front=flashRev?`<div class="fr" style="font-size:28px">${esc(w.f)}</div>`:`<div class="hz" style="font-size:clamp(64px,14vw,110px);line-height:1.1">${esc(w.h)}</div>`;
 VIEW().innerHTML=`<div class="sess"><div class="shead"><button class="x" data-act="quit" aria-label="Quitter">×</button><div class="prog"><i style="width:${flashI/flashQ.length*100}%"></i></div><span class="mute">${flashI+1}/${flashQ.length}</span></div>
 <div class="row" style="justify-content:center;margin-bottom:12px"><button class="chip ${flashRev?'':'on'}" data-act="flipdir" data-v="0">汉字 → français</button><button class="chip ${flashRev?'on':''}" data-act="flipdir" data-v="1">français → 汉字</button></div>
 <div class="flash" data-act="flip"><div class="face">${flashFlip?`<div class="prompt" style="margin:0"><div class="big">${hzHTML(w.h,w.p)}</div><div class="py" style="font-size:24px">${pyHTML(w.p)}</div><div class="fr">${esc(w.f)}</div>${ex?`<div class="mute hz" style="font-weight:500;font-size:18px">${esc(ex.s.replace(/ /g,''))}<br><span style="font-family:Figtree;font-size:14px">${esc(ex.f)}</span></div>`:''}</div>`:`${front}<div class="mute">Touche pour retourner</div>`}</div></div>
 ${flashFlip?`<div class="rate"><button class="btn" data-act="rate" data-q="0">À revoir<small>${ivs[0]}</small></button><button class="btn ghost" data-act="rate" data-q="1">Difficile<small>${ivs[1]}</small></button><button class="btn ok" data-act="rate" data-q="2">Bien<small>${ivs[2]}</small></button><button class="btn gold" data-act="rate" data-q="3">Facile<small>${ivs[3]}</small></button></div>`:`<div style="text-align:center"><button class="btn big" data-act="flip">Voir la réponse</button></div>`}</div>`;
 if(flashFlip&&S.set.auto)say(w.h);
}

/* --- Parler / tuteur IA --- */
let sample=null,dict=null,chat=[],scen=null,chatBusy=false;
const SCEN=[['libre','Discussion libre','聊天'],['present','Se présenter','我叫…'],['resto','Au restaurant','点菜'],['taxi','En taxi','去机场'],['shop','Au marché','多少钱'],['hotel','À l\'hôtel','房间'],['doc','Chez le médecin','不舒服'],['ami','Inviter un ami','周末'],['direction','Demander son chemin','怎么走'],['travail','Entretien d\'embauche','工作']];
ROUTES.parler=()=>{
 VIEW().innerHTML=`<div class="wrap"><h1>Parler</h1><p class="sub">Converse avec 小李 Xiǎo Lǐ, ton tuteur, ou entraîne ta prononciation en répétant des phrases.</p>
 <div class="grid" style="margin-bottom:6px"><button class="card tile" data-act="shadow"><span class="ic">说</span><div><b>Prononciation</b><span>Écouter et répéter 8 phrases${dict?' (avec reconnaissance vocale)':''}</span></div></button><a class="card tile" href="#guide"><span class="ic">旅</span><div><b>Phrases de survie</b><span>Les indispensables en voyage</span></div></a></div>
 <h2>Conversation avec 小李</h2>
 <div id="talkzone">${sample?`<p class="mute">Choisis une situation. 小李 parle simplement (niveau HSK 1-2), te corrige en français et te propose des réponses. Écris en caractères, en pinyin, ou même en français si tu bloques.</p><div class="chips">${SCEN.map(([k,l,z])=>`<button class="chip ${scen===k?'on':''}" data-act="scen" data-k="${k}"><span class="hz">${z}</span>${l}</button>`).join('')}</div><div class="chat" id="chat"></div>${scen?`<form class="composer" id="comp"><input class="inp" id="cin" placeholder="Ta réponse (汉字, pinyin ou français)…" autocomplete="off" aria-label="Ta réponse">${dict?`<button type="button" class="audio" data-act="dictate" aria-label="Dicter" style="width:52px;height:52px">${ICON_MIC}</button>`:''}<button class="btn" type="submit">Envoyer</button></form>`:''}`:`<div class="card empty">${MASCOT(70,'sad')}<p>Le tuteur IA n'est disponible que dans la version Claude de l'app (il a besoin de Claude pour répondre). La prononciation et les dialogues restent accessibles.</p></div>`}</div></div>`;
 if(sample&&scen){renderChat();$('#comp').addEventListener('submit',e=>{e.preventDefault();const v=$('#cin').value.trim();if(v)sendChat(v)})}
};
function renderChat(){const c=$('#chat');if(!c)return;c.innerHTML=chat.map((m,i)=>m.role==='user'?`<div class="msg-u">${esc(m.text)}</div>`:m.err?`<div class="msg-a">${esc(m.err)}</div>`:`<div class="msg-a"><div class="row" style="flex-wrap:nowrap;align-items:flex-start">${audioBtn(m.zh)}<div><div class="zh">${esc(m.zh)}</div><div class="py">${esc(m.py)}</div><div>${esc(m.fr)}</div></div></div>${m.corr?`<div class="corr"><b>Correction :</b> ${esc(m.corr)}</div>`:''}${m.hint?`<div class="hint">Idée de réponse : <button class="chip" data-act="usehint" data-i="${i}"><span class="hz">${esc(m.hint)}</span>${esc(m.hintpy||'')}</button></div>`:''}</div>`).join('')+(chatBusy?`<div class="msg-a mute typing">小李 écrit<i>.</i><i>.</i><i>.</i></div>`:'');const last=c.lastElementChild;if(last)last.scrollIntoView({block:'nearest'})}
async function sendChat(text){if(chatBusy)return;if(text!==null){chat.push({role:'user',text});S.st.talks++;quest('speak',1);save();checkBadges()}const ci=$('#cin');if(ci)ci.value='';chatBusy=true;renderChat();
 const sc=SCEN.find(s=>s[0]===scen);const known=learned().slice(-150).join('、')||'你好、谢谢、我、你、是、不';
 const sys=`Tu es 小李 (Xiǎo Lǐ), tuteur de mandarin chaleureux et drôle, qui parle avec un apprenant francophone visant le niveau A2 (HSK 1-2)${S.why?` (motivation : ${S.why})`:''}. Jeu de rôle : « ${sc[1]} » (joue le rôle adapté : serveur, chauffeur, vendeur, réceptionniste, médecin, ami, recruteur…). Règles : 1 à 2 phrases courtes en chinois simplifié, surtout avec le vocabulaire HSK 1-2 (mots connus de l'apprenant : ${known}). Pose toujours une question pour relancer. Si le dernier message de l'apprenant contient une erreur ou est en français/pinyin, mets dans "corr" une correction brève en français avec la bonne phrase en caractères + pinyin ; sinon "corr" vide. "hint" : une réponse simple possible pour l'apprenant en caractères, "hintpy" son pinyin avec tons. Réponds UNIQUEMENT en JSON : {"zh":"…","py":"pinyin avec tons","fr":"traduction française","corr":"","hint":"…","hintpy":"…"}`;
 const msgs=[{role:'user',content:sys+'\n\nCommence la conversation.'}];for(const m of chat){if(m.role==='user')msgs.push({role:'user',content:m.text});else if(!m.err)msgs.push({role:'assistant',content:JSON.stringify({zh:m.zh,py:m.py,fr:m.fr,corr:m.corr||'',hint:m.hint||'',hintpy:m.hintpy||''})})}
 if(msgs[msgs.length-1].role!=='user')msgs.push({role:'user',content:'(continue)'});
 try{let v;if(typeof sample.json==='function'){v=await sample.json(msgs,{cache:false})}else{const r=await sample(msgs,{cache:false});v=JSON.parse(r.text.slice(r.text.indexOf('{'),r.text.lastIndexOf('}')+1))}
  if(!v||!v.zh)throw new Error('vide');chat.push({role:'a',zh:String(v.zh),py:String(v.py||''),fr:String(v.fr||''),corr:String(v.corr||''),hint:String(v.hint||''),hintpy:String(v.hintpy||'')});chatBusy=false;renderChat();if(S.set.auto)say(String(v.zh));addXP(5);save()}
 catch(e){chatBusy=false;chat.push({role:'a',err:e&&e.code==='rate_limited'?'小李 a besoin d\'une pause, réessaie dans une minute.':e&&e.code==='not_granted'?'Accès au tuteur refusé.':'小李 n\'a pas pu répondre. Réessaie.'});renderChat()}}

/* --- Profil & stats --- */
ROUTES.profil=()=>{
 const A=a2();const acc=S.st.ok+S.st.ko?Math.round(S.st.ok/(S.st.ok+S.st.ko)*100):0;const days=[];const d=new Date();d.setDate(d.getDate()-83);for(let i=0;i<84;i++){const k=dkey(d);days.push([S.days[k]||0,S.frozen[k]]);d.setDate(d.getDate()+1)}
 const L=level(),nx=need(L+1),cu=need(L);const wk=[],wl=[];const d2=new Date();d2.setDate(d2.getDate()-6);for(let i=0;i<7;i++){wl.push(d2.toLocaleDateString('fr-FR',{weekday:'short'}));wk.push(S.days[dkey(d2)]||0);d2.setDate(d2.getDate()+1)}
 const cnt={new:0,learn:0,known:0,mast:0};WORDS.forEach(w=>cnt[status(w.h)[0]]++);const mins=Math.round(S.st.ms/60000);const SL=[['mast','Maîtrisés'],['known','Connus'],['learn','En cours'],['new','Nouveaux']];
 VIEW().innerHTML=`<div class="wrap"><div class="row" style="gap:18px;flex-wrap:nowrap">${MASCOT(80,'happy')}<div><h1>Ta progression</h1><p class="sub" style="margin:0">Niveau ${L} · ${esc(title())} — encore ${nx-S.xp} XP pour le niveau ${L+1}.</p></div></div>
 <div class="bar" style="height:12px;margin:14px 0 20px"><i style="width:${Math.round((S.xp-cu)/(nx-cu)*100)}%;background:var(--gold)"></i></div>
 <div class="kpis"><div class="card kpi"><b>${S.xp}</b><span>XP au total</span></div><div class="card kpi"><b>${streak()}</b><span>jours de suite</span></div><div class="card kpi"><b>${learned().length}</b><span>mots appris / ${WORDS.length}</span></div><div class="card kpi"><b>${knownChars().size}</b><span>caractères connus</span></div><div class="card kpi"><b>${acc} %</b><span>de bonnes réponses</span></div><div class="card kpi"><b>${mins<60?mins+' min':Math.floor(mins/60)+' h '+pad(mins%60)}</b><span>de pratique</span></div></div>
 <div class="two" style="margin-top:16px"><section class="card"><h3>XP des 7 derniers jours</h3>${barChart(wk,wl,n=>n>=S.set.goal)}</section>
 <section class="card"><h3>Tes ${WORDS.length} mots</h3><div class="stack-bar">${SL.map(([k])=>`<i class="${k}" style="width:${cnt[k]/WORDS.length*100}%"></i>`).join('')}</div><div class="legend">${SL.map(([k,l])=>`<span><i class="${k}"></i>${l} <b>${cnt[k]}</b></span>`).join('')}</div></section></div>
 <h2>Objectif A2 : ${A.total} %</h2><div class="a2"><i style="width:${A.total}%"></i></div>
 <div class="card" style="margin-top:12px"><table><tbody>${[['Vocabulaire connu (40 %)',A.lw],['Unités validées (25 %)',A.ud],['Examen blanc (15 %)',A.ex],['Grammaire étudiée (10 %)',A.gd],['Dialogues et histoires (10 %)',A.dd]].map(([l,v])=>`<tr><td>${l}</td><td style="width:45%"><div class="bar" style="margin:6px 0"><i style="width:${Math.round(v*100)}%"></i></div></td><td style="text-align:right;width:56px">${Math.round(v*100)} %</td></tr>`).join('')}</tbody></table></div>
 <h2>12 dernières semaines</h2><div class="cal" role="img" aria-label="Activité des 12 dernières semaines">${days.map(([x,f])=>`<i class="${x>=S.set.goal?'l3':x>=S.set.goal/2?'l2':x>0?'l1':f?'fz':''}" title="${x} XP"></i>`).join('')}</div>
 <h2>Sceaux (${Object.keys(S.badges).length}/${BADGES.length})</h2><div class="badges">${BADGES.map(([id,hz,n,desc])=>`<div class="card badge ${S.badges[id]?'':'off'}"><div class="stamp ${S.badges[id]?'done':''}"><span><b style="font-size:24px">${hz}</b></span></div><b>${n}</b><div class="mute" style="font-size:13px">${desc}</div></div>`).join('')}</div>
 <h2>Réglages</h2><div class="card">
  <div class="toggle"><span>Objectif quotidien</span><select data-act="setgoal" class="inp" style="width:auto">${[20,50,100,150].map(g=>`<option value="${g}" ${S.set.goal===g?'selected':''}>${g} XP ${g===20?'(détente)':g===50?'(régulier)':g===100?'(sérieux)':'(intensif)'}</option>`).join('')}</select></div>
  <div class="toggle"><span>Apparence</span><div class="seg">${[['auto','Auto'],['light','Clair'],['dark','Sombre']].map(([k,l])=>`<button class="chip ${S.set.theme===k?'on':''}" data-act="settheme" data-v="${k}">${l}</button>`).join('')}</div></div>
  <div class="toggle"><span>Vitesse de la voix <b id="ratev">${S.set.rate.toFixed(2)}</b></span><input type="range" min="0.5" max="1.2" step="0.05" value="${S.set.rate}" data-act="setrate" aria-label="Vitesse de la voix"></div>
  <div class="toggle"><span>Voix : ${esc(zhVoices[0]?.name||(tts?'voix Claude':'aucune voix chinoise trouvée'))}</span><button class="btn sm ghost" data-act="say" data-t="你好，我是你的中文老师。">Tester</button></div>
  ${[['py','Afficher le pinyin dans les quiz'],['col','Couleurs des tons'],['auto','Lecture audio automatique'],['sfx','Effets sonores']].map(([k,l])=>`<div class="toggle"><span>${l}</span><button class="sw ${S.set[k]?'on':''}" data-act="settog" data-k="${k}" aria-label="${l}"></button></div>`).join('')}
 </div>
 <h2>Rappels et application</h2><div class="card" id="remcard">${remCard()}</div>
 <h2>Sauvegarde</h2><div class="card"><p class="mute">${PWA?'Ta progression est enregistrée sur cet appareil. Copie ta sauvegarde pour la transférer ailleurs ou la mettre à l\'abri.':dbRef&&dbReady?'Ta progression est enregistrée dans ton compte et te suit sur tous tes appareils.':'Ta progression est enregistrée dans ce navigateur.'}</p><div class="row"><button class="btn sm ghost" data-act="backup">Copier ma sauvegarde</button><button class="btn sm ghost" data-act="restore">Restaurer</button><button class="btn sm ghost" data-act="reset" style="color:var(--bad)">Tout réinitialiser</button></div></div></div>`;
};

/* ================= Moteur de session ================= */
let SES=null;
function distractors(w,n,key='f'){const same=UW[w.u].filter(x=>x!==w&&x[key]!==w[key]);const near=WORDS.filter(x=>Math.abs(x.u-w.u)<=3&&x!==w&&x[key]!==w[key]);const pool=shuffle(same).concat(shuffle(near));const out=[];const seen=new Set([w[key]]);for(const x of pool){if(out.length>=n)break;if(!seen.has(x[key])){seen.add(x[key]);out.push(x)}}return out}
function exFor(w,lvl){const T=['h2f','f2h','listen'];if(variants(w.p).length)T.push('tone');if(EX[w.h])T.push('cloze');if(lvl>=1){T.push('dictation');if(EX[w.h])T.push('cloze');if([...w.h].filter(isHan).length<=2)T.push('write')}return{type:pick(T),w}}
function runSession(title,items,onDone,opts={}){SES={title,items,i:0,ok:0,ko:0,fko:0,xp:0,combo:0,best:0,touched:{},onDone,opts,t0:Date.now(),lvl0:level()};inSession=true;document.body.classList.add('insess');renderItem()}
const firstScore=s=>{const n=s.items.filter(i=>!i.retry).length;return n?Math.round(100*(n-s.fko)/n):0};
function sessHead(){const p=SES.i/SES.items.length*100;return `<div class="shead"><button class="x" data-act="quit" aria-label="Quitter">×</button><div class="prog"><i style="width:${p}%"></i></div>${SES.combo>=3?`<span class="combo">火 ${SES.combo}</span>`:''}</div>`}
function footer(h){SES._foot=h}
const opts4=(w,key)=>shuffle([w,...distractors(w,3,key)]);
const optBtns=o=>`<div class="opts">${o.map((x,i)=>`<button class="opt" data-act="choose" data-i="${i}"><kbd>${i+1}</kbd>${x.html}</button>`).join('')}</div>`;
function renderItem(){
 if(SES.i>=SES.items.length)return endSession();const it=SES.items[SES.i];SES.answered=false;const w=it.w;let body='';const showPy=S.set.py;footer('');
 switch(it.type){
 case 'intro':{const cs=[...w.h].filter(isHan);const ex=EX[w.h];body=`<div class="q"><span class="newtag">Nouveau mot</span></div><div class="prompt"><div class="tzrow n${cs.length}">${cs.map((c,i)=>`<div class="tzg" data-act="introanim" data-c="${esc(c)}" id="tz${i}"><span class="c">${esc(c)}</span></div>`).join('')}</div><div class="py" style="font-size:26px">${pyHTML(w.p)}</div><div class="fr">${esc(w.f)}</div><div class="row" style="justify-content:center">${audioBtn(w.h,'big')}${slowBtn(w.h)}<button class="btn ghost sm" data-act="introanim" data-c="all">Ordre des traits</button></div>${ex?`<div class="exbox">${audioBtn(ex.s)}<div style="text-align:left"><div class="zh">${esc(ex.s.replace(/ /g,''))}</div><div class="py">${pyHTML(ex.p)}</div><div class="mute">${esc(ex.f)}</div></div></div>`:''}</div>`;footer(`<button class="btn big" data-act="cont" style="margin-left:auto">Continuer</button>`);break}
 case 'h2f':case 'f2h':case 'listen':case 'tone':{
  let opts,prompt,q;
  if(it.type==='h2f'){q='Que signifie ce mot ?';prompt=`<div class="big">${hzHTML(w.h,w.p)}</div>${showPy?`<div class="py">${pyHTML(w.p)}</div>`:''}${audioBtn(w.h)}`;opts=opts4(w,'f').map(x=>({ok:x===w,html:esc(x.f),v:x.f}))}
  else if(it.type==='f2h'){q='Comment dit-on…';prompt=`<div class="fr">« ${esc(w.f)} »</div>`;opts=opts4(w,'h').map(x=>({ok:x===w,html:`<span class="hz">${esc(x.h)}</span>${showPy?`<small>${esc(x.p)}</small>`:''}`,say:x.h,v:x.h}))}
  else if(it.type==='listen'){q='Qu\'as-tu entendu ?';prompt=`<div class="row">${audioBtn(w.h,'big')}${slowBtn(w.h)}</div>`;opts=opts4(w,'h').map(x=>({ok:x===w,html:`<span class="hz">${esc(x.h)}</span>`,v:x.h}))}
  else{q='Choisis le bon pinyin';prompt=`<div class="big">${esc(w.h)}</div><div class="mute">${esc(w.f)}</div>${audioBtn(w.h)}`;opts=shuffle([w.p,...variants(w.p,3)]).map(p=>({ok:p===w.p,html:`<span style="font-size:22px">${esc(p)}</span>`,v:p}))}
  it._opts=opts;body=`<div class="q">${q}</div><div class="prompt">${prompt}</div>${optBtns(opts)}`;
  if(it.type==='listen'||it.type==='tone'||(it.type==='h2f'&&S.set.auto))setTimeout(()=>say(w.h),250);
  break}
 case 'cloze':{const ex=EX[w.h];it._opts=opts4(w,'h').map(x=>({ok:x===w,html:`<span class="hz">${esc(x.h)}</span>${showPy?`<small>${esc(x.p)}</small>`:''}`,v:x.h}));body=`<div class="q">Complète la phrase</div><div class="prompt"><div class="mid cloze">${toks(ex.s).map(t=>t===w.h?'<span class="blank">？</span>':esc(t)).join('')}</div><div class="mute">${esc(ex.f)}</div></div>${optBtns(it._opts)}`;break}
 case 'pinyin':case 'dictation':{const dic=it.type==='dictation';body=`<div class="q">${dic?'Écris en pinyin ce que tu entends':'Écris le pinyin'}</div><div class="prompt">${dic?`<div class="row">${audioBtn(w.h,'big')}${slowBtn(w.h)}</div>`:`<div class="big">${esc(w.h)}</div><div class="mute">${esc(w.f)}</div>`}</div><form id="pyf"><input class="inp" id="pyin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ex. ni3 hao3 ou nǐ hǎo" aria-label="Pinyin"></form><p class="mute" style="font-size:14px;margin-top:8px">Tons en chiffres (ni3) ou accents. Sans tons, c'est accepté mais signalé. « ü » s'écrit v.</p>`;footer(`<button class="btn big" data-act="pycheck" style="margin-left:auto">Vérifier</button>`);if(dic)setTimeout(()=>say(w.h),300);break}
 case 'order':{const tk=toks(it.s).filter(t=>!PUNCT.test(t));const pool=tk.map((t,i)=>({t,i}));if(it.extra){shuffle(WORDS.filter(x=>!tk.includes(x.h)&&x.u<=Math.max(3,it.u||5)&&x.h.length<=2)).slice(0,2).forEach(x=>pool.push({t:x.h,i:-1}))}it._toks=shuffle(pool);it._ans=[];body=`<div class="q">${it.extra?'Traduis en chinois':'Remets la phrase dans l\'ordre'}</div><div class="prompt"><div class="fr" style="font-size:20px">« ${esc(it.f)} »</div>${it.extra?'':audioBtn(it.s)}</div><div class="tokens answer" id="ans"></div><div class="tokens" id="pool">${it._toks.map((x,k)=>`<button class="tok" data-act="tok" data-k="${k}">${esc(x.t)}${showPy&&W[x.t]?`<small>${esc(W[x.t].p)}</small>`:''}</button>`).join('')}</div>`;footer(`<button class="btn big" data-act="ordcheck" style="margin-left:auto">Vérifier</button>`);break}
 case 'tf':{body=`<div class="q">Vrai ou faux ? Écoute la phrase.</div><div class="prompt"><div class="row">${audioBtn(it.s,'big')}${slowBtn(it.s)}</div><div class="fr" style="font-size:20px">« ${esc(it.shown)} »</div><div class="mute">Est-ce la bonne traduction ?</div></div><div class="opts"><button class="opt" data-act="tfpick" data-v="1"><kbd>1</kbd>Vrai</button><button class="opt" data-act="tfpick" data-v="0"><kbd>2</kbd>Faux</button></div>`;setTimeout(()=>say(it.s),300);break}
 case 'match':{const L=shuffle(it.ws.map((x,i)=>({i,h:x.h}))),R=shuffle(it.ws.map((x,i)=>({i,f:x.f})));it._sel=null;it._left=it.ws.length;it._miss=0;body=`<div class="q">Associe les paires</div><div class="match"><div style="display:grid;gap:10px">${L.map(x=>`<button class="opt" data-act="m" data-side="L" data-i="${x.i}"><span class="hz">${esc(x.h)}</span></button>`).join('')}</div><div style="display:grid;gap:10px">${R.map(x=>`<button class="opt" data-act="m" data-side="R" data-i="${x.i}">${esc(x.f)}</button>`).join('')}</div></div>`;break}
 case 'write':{const cs=[...w.h].filter(isHan);it._c=cs[it.ci||0]||cs[0];body=`<div class="q">Trace le caractère</div><div class="prompt" style="margin-bottom:10px"><div class="fr">${esc(w.f)}</div><div class="py">${pyHTML(w.p)}${cs.length>1?` — caractère ${(it.ci||0)+1} : ${cs.map((c,i)=>i===(it.ci||0)?'<b>?</b>':esc(c)).join('')}`:''}</div></div><div class="writer"><div class="wbox">${GRIDSVG}<div class="hw" id="hw"></div></div><div class="row"><button class="btn sm ghost" data-act="whint">Indice</button><button class="btn sm ghost" data-act="wskip">Passer</button></div></div>`;break}
 case 'speak':{body=`<div class="q">Écoute et répète à voix haute</div><div class="prompt"><div class="mid">${esc(it.s.replace(/ /g,''))}</div><div class="py">${pyHTML(it.p)}</div><div class="mute">${esc(it.f)}</div><div class="row" style="justify-content:center">${audioBtn(it.s,'big')}${slowBtn(it.s)}</div><div id="spk" class="mute" style="min-height:28px"></div></div>`;footer(`${dict?`<button class="btn gold" data-act="spkrec">${ICON_MIC} Parler</button>`:''}<span class="row" style="margin-left:auto"><button class="btn ghost" data-act="spkself" data-v="0">À retravailler</button><button class="btn ok" data-act="spkself" data-v="1">Je l'ai bien dit</button></span>`);setTimeout(()=>say(it.s),300);break}
 case 'dlgq':{it._opts=it.o.map((t,i)=>({ok:i===it.a,html:esc(t),v:t}));body=`<div class="q">Compréhension · ${esc(it.dt)}</div><div class="prompt"><button class="btn ghost" data-act="replayq" data-k="${it.k||'d'}" data-id="${it.d}">Réécouter le texte</button><div class="fr" style="font-size:21px">${esc(it.q)}</div></div>${optBtns(it._opts)}`;break}
 case 'tonedrill':{body=`<div class="q">Quel ton entends-tu ?</div><div class="prompt">${audioBtn(it.set[1][it.t],'big')}<div class="py" style="font-size:24px">${it.set[0]}</div></div><div class="tonebtns">${[1,2,3,4].map(n=>`<button data-act="tdpick" data-n="${n}" class="t${n}" ${it.set[1][n-1]?'':'disabled'}>${setTone(it.set[0],n)}<small>${n}e ton</small></button>`).join('')}</div>`;setTimeout(()=>say(it.set[1][it.t]),250);break}
 }
 VIEW().innerHTML=`<div class="sess">${sessHead()}<div class="item">${body}</div></div><div class="feedback" id="fb"><div class="in">${SES._foot||''}</div></div>`;
 if(it.type==='intro'&&S.set.auto)setTimeout(()=>say(w.h),250);
 if(it.type==='pinyin'||it.type==='dictation'){$('#pyf').addEventListener('submit',e=>{e.preventDefault();ACT.pycheck()});setTimeout(()=>$('#pyin')&&$('#pyin').focus(),50)}
 if(it.type==='write')setupWrite(it);
}
function answer(ok,{sol='',sub='',noSrs=false,given=''}={}){
 if(SES.answered)return;SES.answered=true;const it=SES.items[SES.i];it._given=given;
 if(ok){SES.ok++;SES.combo++;SES.best=Math.max(SES.best,SES.combo);SES.xp+=10+(SES.combo>=5?5:0);S.st.ok++}else{it._wrong=true;SES.ko++;if(!it.retry)SES.fko++;SES.combo=0;S.st.ko++;if(!SES.opts.noRetry&&!it.retry&&!['speak','dlgq','tf'].includes(it.type))SES.items.push(Object.assign({},it,{retry:true,_wrong:false}))}
 if(it.w&&!noSrs&&!it.nosrs){const h=it.w.h;SES.touched[h]=(SES.touched[h]??true)&&ok}
 sfx(ok);
 const fb=$('#fb');fb.className='feedback '+(ok?'good':'bad');
 const praise=pick(['太好了 ! Excellent !','对 ! Correct !','很好 ! Très bien !','Bravo !','完美 ! Parfait !','厉害 ! Impressionnant !']);
 const why=!ok&&sample&&it.type!=='speak'?`<button class="btn ghost sm" data-act="why">Pourquoi ?</button>`:'';
 fb.innerHTML=`<div class="in"><div class="msg"><b>${ok?praise:'Pas tout à fait…'}</b>${sol?`<div>${sol}</div>`:''}${sub?`<div class="mute">${sub}</div>`:''}<div id="whybox" class="aibox" hidden></div></div><div class="row">${why}<button class="btn ${ok?'ok':''}" data-act="cont" id="contb">Continuer</button></div></div>`;
 setTimeout(()=>$('#contb')&&$('#contb').focus(),30);
}
function solW(w){return `<span class="hz" style="font-size:22px">${esc(w.h)}</span> ${esc(w.p)} — ${esc(w.f)}`}
function endSession(){
 const s=SES;inSession=false;document.body.classList.remove('insess');try{if(writer&&writer.cancelQuiz)writer.cancelQuiz()}catch(e){}
 let newW=0;for(const [h,ok] of Object.entries(s.touched))if(W[h]){if(!S.srs[h])newW++;grade(h,ok?2:0)}if(newW)quest('words',newW);
 const graded=s.ok+s.ko;const pct=graded?Math.round(s.ok/graded*100):100;const perfect=s.ko===0&&graded>=4;
 s.xp+=20+(perfect?10:0);addXP(s.xp);S.st.sessions++;S.st.ms+=Math.min(Date.now()-s.t0,30*60000);if(perfect){S.st.perfect++;quest('perfect')}
 const k=s.opts.kind;if(k==='lesson')quest('lesson');if(k==='review')quest('review',Object.keys(s.touched).length);if(k==='dialogue'||k==='story')quest('listen');
 const res=s.onDone?s.onDone(pct,s)||{}:{};save();checkBadges();
 const up=level()>s.lvl0;
 VIEW().innerHTML=`<div class="wrap end">${MASCOT(110,pct>=60?'happy':'')}<div class="stamp done"><span><b>${res.hz||(pct>=80?'好':'加')}</b></span></div><h1>${res.title||(pct>=80?'Session réussie !':'Bien joué, continue !')}</h1><p class="sub">${esc(s.title)}</p>
 <div class="kpis k3"><div class="card kpi"><b>+${s.xp}</b><span>XP gagnés</span></div><div class="card kpi"><b>${pct} %</b><span>de réussite</span></div><div class="card kpi"><b>${s.best}</b><span>meilleure série</span></div></div>
 ${res.msg?`<p>${res.msg}</p>`:''}<div class="row" style="justify-content:center">${res.next||''}<a class="btn ${res.next?'ghost':''}" href="#accueil">Accueil</a></div></div>`;
 if(pct>=80||up){confetti();fanfare()}
 if(up)setTimeout(()=>$('.end')&&modal(`${MASCOT(100,'happy')}<h2>Niveau ${level()} !</h2><p>${esc(title())}</p><button class="btn" data-close>Super !</button>`),900);
 SES=null;updateTop();
}

/* --- Générateurs --- */
function startLesson(uid,pi){
 const ws=PARTS(uid)[pi];const items=[];const groups=[];for(let i=0;i<ws.length;i+=3)groups.push(ws.slice(i,i+3));
 groups.forEach((g,gi)=>{g.forEach(w=>items.push({type:'intro',w}));const prev=groups.slice(0,gi+1).flat();shuffle(g).forEach(w=>items.push({type:pick(['h2f','f2h']),w}));if(gi>0)items.push({type:pick(['listen','h2f']),w:pick(prev)})});
 for(let i=0;i<ws.length;i+=5){const c=ws.slice(i,i+5);if(c.length>=3)items.push({type:'match',ws:c})}
 shuffle(ws.filter(w=>EX[w.h])).slice(0,3).forEach(w=>items.push({type:'cloze',w}));
 shuffle(ws).slice(0,3).forEach(w=>items.push({type:variants(w.p).length?pick(['listen','tone']):'listen',w}));
 const single=ws.filter(w=>[...w.h].filter(isHan).length===1);if(single.length)items.push({type:'write',w:pick(single),ol:true});
 runSession(`Unité ${uid} · ${PARTS(uid).length>1?`Mots ${pi+1}/${PARTS(uid).length}`:'Mots nouveaux'}`,items,()=>{const u=S.units[uid]=S.units[uid]||{};u.l=u.l||[];u.l[pi]=true;return{next:nextBtn(uid)}},{kind:'lesson'});
}
function gItems(keys,extra){const items=[];for(const k of keys)for(const e of GRAMMAR[k].e){const n=toks(e[0]).filter(t=>!PUNCT.test(t)).length;if(n>=2)items.push({type:'order',s:e[0],p:e[1],f:e[2],extra:!!extra,u:gUnit[k]})}return items}
function startGrammar(uid){const u=UNITS[uid-1];const items=shuffle(gItems(u.g));const ex=shuffle(u.g.flatMap(g=>GRAMMAR[g].e));items.push(...ex.slice(0,2).map(e=>({type:'order',s:e[0],p:e[1],f:e[2],extra:true,u:uid})));items.push(...ex.slice(0,2).map(e=>({type:'speak',s:e[0],p:e[1],f:e[2]})));runSession(`Unité ${uid} · Grammaire`,items,()=>{const x=S.units[uid]=S.units[uid]||{};x.g=true;return{hz:'法',next:nextBtn(uid)}},{kind:'grammar'})}
function tfItem(pool){const a=pick(pool);const t=Math.random()<.5;const b=pick(pool.filter(x=>x.f!==a.f));return{type:'tf',s:a.s,shown:t?a.f:b.f,truth:t,real:a.f}}
function startDlgEx(id){const d=DIALOGUES[id];const items=d.q.map(([q,o,a])=>({type:'dlgq',q,o,a,d:id,dt:d.t,k:'d'}));const pool=d.l.map(l=>({s:l[1],p:l[2],f:l[3]}));shuffle(d.l.filter(l=>toks(l[1]).length>=3)).slice(0,2).forEach(l=>items.push({type:'order',s:l[1],p:l[2],f:l[3]}));items.push(tfItem(pool),tfItem(pool));shuffle(d.l).slice(0,2).forEach(l=>items.push({type:'speak',s:l[1],p:l[2],f:l[3]}));const uid=UNITS.find(u=>u.d===id).id;runSession(`Dialogue : ${d.t}`,items,()=>{const x=S.units[uid]=S.units[uid]||{};x.d=true;return{hz:'话',next:nextBtn(uid)}},{kind:'dialogue'})}
function startStory(i){const s=STORIES[i];const items=s.q.map(([q,o,a])=>({type:'dlgq',q,o,a,d:i,dt:s.t,k:'s'}));const pool=s.l.map(l=>({s:l[0],p:l[1],f:l[2]}));items.push(tfItem(pool),tfItem(pool));shuffle(s.l.filter(l=>toks(l[0]).length<=9)).slice(0,2).forEach(l=>items.push({type:'order',s:l[0],p:l[1],f:l[2]}));runSession(`Histoire : ${s.t}`,items,(pct,ss)=>{const sc=firstScore(ss);S.stories[i]=Math.max(S.stories[i]||0,sc);return{hz:'读',title:`Histoire lue · ${sc} %`,next:unitSteps(s.u).find(x=>!x.done)?nextBtn(s.u):`<a class="btn" href="#histoires">Autres histoires</a>`}},{kind:'story'})}
function startTest(uid){const ws=shuffle(UW[uid]).slice(0,10);const items=ws.map(w=>exFor(w,1)).map(x=>x.type==='write'||x.type==='dictation'?{type:pick(['f2h','listen']),w:x.w}:x);items.push(...shuffle(gItems(UNITS[uid-1].g)).slice(0,2));items.push(...shuffle(gItems(UNITS[uid-1].g,true)).slice(0,1));const d=DIALOGUES[UNITS[uid-1].d];items.push(...d.q.map(([q,o,a])=>({type:'dlgq',q,o,a,d:UNITS[uid-1].d,dt:d.t,k:'d'})));items.push(tfItem(d.l.map(l=>({s:l[1],p:l[2],f:l[3]}))));
 runSession(`Test de l'unité ${uid}`,shuffle(items),(pct,s)=>{const score=firstScore(s);const u=S.units[uid]=S.units[uid]||{};u.t=Math.max(u.t||0,score);const ok=score>=80;
  return{hz:ok?String(uid):'再',title:ok?`Unité ${uid} validée : sceau obtenu !`:`Score : ${score} %`,msg:ok?'Le sceau rouge est apposé sur ton parcours.':'Il faut 80 % de réponses justes du premier coup. Révise les mots de l\'unité et retente ta chance !',next:ok?nextBtn(uid):`<button class="btn" data-act="retest" data-u="${uid}">Réessayer</button>`}},{kind:'test'})}
function startReview(list){const hs=list.slice(0,20);const items=hs.map(h=>exFor(W[h],S.srs[h].iv>=3?1:0));const ws=hs.map(h=>W[h]);if(ws.length>=5)items.splice(Math.floor(items.length/2),0,{type:'match',ws:shuffle(ws).slice(0,5)});runSession('Révision',items,()=>({hz:'复',msg:`Prochaine révision ${nextDue()}.`}),{kind:'review'})}
function startExam(){const items=shuffle(WORDS).slice(0,14).map(w=>exFor(w,0));items.push(...shuffle(gItems(GKEYS)).slice(0,4),...shuffle(gItems(GKEYS,true)).slice(0,2));for(const k of shuffle(Object.keys(DIALOGUES)).slice(0,3)){const d=DIALOGUES[k];const [q,o,a]=pick(d.q);items.push({type:'dlgq',q,o,a,d:+k,dt:d.t,k:'d'})}items.push(tfItem(ALLSENT),tfItem(ALLSENT));for(const i of shuffle(STORIES.map((s,i)=>i)).slice(0,2)){const [q,o,a]=pick(STORIES[i].q);items.push({type:'dlgq',q,o,a,d:i,dt:STORIES[i].t,k:'s'})}items.push(...shuffle(WORDS.filter(w=>[...w.h].filter(isHan).length===1)).slice(0,3).map(w=>({type:'write',w})));
 runSession('Examen blanc A2',shuffle(items).map(x=>Object.assign(x,{nosrs:true})),(pct,s)=>{const score=firstScore(s);S.st.exam=Math.max(S.st.exam,score);return{hz:score>=80?'A2':'考',title:`Examen blanc : ${score} %`,msg:score>=80?'Niveau A2 en vue ! Continue les révisions pour consolider.':'Continue le parcours et les révisions, puis retente l\'examen.'}},{noRetry:true,kind:'exam'})}
function startShadow(){const maxU=Math.max(2,...UNITS.filter(u=>S.units[u.id]).map(u=>u.id));runSession('Prononciation',shuffle(ALLSENT.filter(x=>x.u<=maxU)).slice(0,8).map(x=>({type:'speak',...x})),()=>({hz:'说'}),{kind:'speak'})}
function toneDrill(){const items=[];for(let i=0;i<10;i++){const set=pick(TONE_SETS);let t;do{t=Math.floor(Math.random()*4)}while(!set[1][t]);items.push({type:'tonedrill',set,t})}runSession('Entraînement des tons',items,(pct,s)=>{const sc=10-s.fko;S.tones=Math.max(S.tones,sc);return{hz:'声',title:`${sc} / 10`}},{kind:'tones'})}
function pairDrill(){runSession('Paires de tons',shuffle(WORDS.filter(w=>sylls(w.p).length===2&&variants(w.p,3).length>=3)).slice(0,10).map(w=>({type:'tone',w,nosrs:true})),()=>({hz:'声'}),{kind:'tones'})}
function dictDrill(){const pool=learned().length>=10?learned().map(h=>W[h]):WORDS.filter(w=>w.u<=3);runSession('Dictée pinyin',shuffle(pool).slice(0,10).map(w=>({type:'dictation',w,nosrs:true})),()=>({hz:'听'}),{kind:'tones'})}

/* --- Écriture --- */
function setupWrite(it){const el=$('#hw');let mistakes=0;writer=makeWriter(el,it._c,{showOutline:!!it.ol,showCharacter:false,showHintAfterMisses:2});if(!writer){answer(true,{sol:solW(it.w)});return}
 const p=writer.quiz({onMistake:()=>{mistakes++},onComplete:(d)=>{S.st.written++;quest('write');const ok=(d.totalMistakes||mistakes)<=4;setTimeout(()=>answer(ok,{sol:solW(it.w),sub:ok?'':'Trop d\'erreurs de traits : revois l\'animation dans l\'atelier Caractères.'}),400)}});if(p&&p.catch)p.catch(()=>{})}
async function animChars(cs,which,boxes){for(let i=0;i<cs.length;i++){if(which!=='all'&&cs[i]!==which)continue;const box=boxes[i];if(!box)continue;const size=box.clientWidth;box.innerHTML='';const wr=makeWriter(box,cs[i],{width:size,height:size,padding:8,showOutline:true});if(!wr){box.innerHTML=`<span class="c">${esc(cs[i])}</span>`;continue}await new Promise(r=>{wr.animateCharacter({onComplete:r});setTimeout(r,8000)})}}


/* ================= Rappels, installation ================= */
let downloads=null,desk=null,deskState='unavailable';
const PWA=!!window.MANDARIN_PWA;
const APP_URL=PWA?location.origin+location.pathname:'https://claude.ai/artifact/RNfXPBrfShx7MNqTt5Upzj';
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let installEvt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;refreshRem()});
window.addEventListener('appinstalled',()=>{installEvt=null;toast('Mandarin A2 est installée sur ton écran d\'accueil !');refreshRem()});
function pwaCard(){if(standalone())return `<div class="remrow"><span class="ic hz">机</span><div><b>Application installée</b><p class="mute">Mandarin A2 est sur ton écran d'accueil et fonctionne même sans connexion. Ta progression reste enregistrée sur ce téléphone : pense à « Copier ma sauvegarde » de temps en temps.</p></div></div>`;
 if(installEvt)return `<div class="remrow"><span class="ic hz">机</span><div><b>Installer sur ce téléphone</b><p class="mute">Ajoute Mandarin A2 à ton écran d'accueil : icône, plein écran et fonctionnement hors ligne.</p><button class="btn sm" data-act="pwainstall">Installer l'application</button></div></div>`;
 return `<div class="remrow"><span class="ic hz">机</span><div><b>Installer sur ce téléphone</b><p class="mute">${isIOS?'iPhone : ouvre cette page dans <b>Safari</b>, touche le bouton <b>Partager</b> (carré avec une flèche), puis <b>« Sur l\'écran d\'accueil »</b>.':'Android : ouvre cette page dans <b>Chrome</b>, touche le menu <b>⋮</b>, puis <b>« Installer l\'application »</b> ou <b>« Ajouter à l\'écran d\'accueil »</b>.'}</p></div></div>`}
function remCard(){const hs=[];for(let h=7;h<=22;h++)for(const m of ['00','30'])hs.push(pad(h)+':'+m);
 return `<div class="toggle"><span>Heure du rappel quotidien</span><select class="inp" data-act="setrem" style="width:auto" aria-label="Heure du rappel">${hs.map(h=>`<option ${S.set.remH===h?'selected':''}>${h}</option>`).join('')}</select></div>
 <div class="remrow"><span class="ic hz">机</span><div><b>Sur ton téléphone</b><p class="mute">Ajoute un rappel quotidien à ton agenda (iPhone ou Android) : ton téléphone t'enverra une notification chaque jour à ${S.set.remH}, avec le lien vers l'app.</p>${downloads||PWA?`<button class="btn sm" data-act="ics">Ajouter le rappel à mon agenda</button>`:`<p class="mute">Le téléchargement du rappel n'est pas disponible dans cette vue : ouvre l'app depuis claude.ai.</p>`}</div></div>
${PWA?pwaCard():`<div class="remrow"><span class="ic hz">脑</span><div><b>Sur ton ordinateur</b>${desk&&desk.notification?`<p class="mute">Tu es dans l'application installée. Elle t'envoie une notification à ${S.set.remH} si ton objectif du jour n'est pas atteint (tant qu'elle est ouverte, même en arrière-plan).</p><div class="toggle" style="border:0"><span>Notifications sur l'ordinateur</span><button class="sw ${S.set.notif?'on':''}" data-act="notiftog" aria-label="Notifications sur l'ordinateur"></button></div>`:deskState==='available'?`<p class="mute">Installe Mandarin A2 comme une vraie application (fenêtre et icône à elle) depuis l'app Claude pour ordinateur, avec des notifications de rappel.</p><button class="btn sm" data-act="install">Installer l'application</button>`:deskState==='installed'?`<p class="mute">L'application est installée sur cet ordinateur.</p>${desk&&desk.install.open?`<button class="btn sm" data-act="openapp">Ouvrir l'application</button>`:''}`:`<p class="mute">Ouvre ce lien dans l'app Claude pour ordinateur (Mac ou Windows) pour installer Mandarin A2 comme une application, avec notifications.</p>`}</div></div>`}`}
function rethemeView(){if(!inSession&&/^caracteres/.test(route.cur||'')&&charSel)showChar(charSel)}
function refreshRem(){const c=$('#remcard');if(c)c.innerHTML=remCard()}
function icsText(){const [h,m]=S.set.remH.split(':');const d=new Date();const ds=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());const st=ds+'T'+h+m+'00';const end=new Date(d.getFullYear(),d.getMonth(),d.getDate(),+h,+m+10);const en=end.getFullYear()+pad(end.getMonth()+1)+pad(end.getDate())+'T'+pad(end.getHours())+pad(end.getMinutes())+'00';const now=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mandarin A2//FR','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:mandarin-a2-rappel-'+Date.now()+'@artifact','DTSTAMP:'+now,'DTSTART:'+st,'DTEND:'+en,'RRULE:FREQ=DAILY','SUMMARY:学中文 · 10 minutes de chinois','DESCRIPTION:Ta série t\'attend ! Révise tes mots et avance dans le parcours : '+APP_URL,'URL:'+APP_URL,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:学中文 · C\'est l\'heure de ton chinois !','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')}
function drawIcon(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#c8251d';x.beginPath();x.roundRect?x.roundRect(0,0,256,256,56):x.rect(0,0,256,256);x.fill();x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=10;x.strokeRect(40,40,176,176);x.fillStyle='#fff';x.font='900 140px "Noto Serif SC",serif';x.textAlign='center';x.textBaseline='middle';x.fillText('中',128,136);return c.toDataURL('image/png')}
function remTick(){if(!desk||!desk.notification)return;try{desk.app.dock.setBadge(String(dueList().length||'')).catch(()=>{})}catch(e){}
 if(!S.set.notif)return;const k=dkey();if(S.notifDay===k)return;const n=new Date();const cur=pad(n.getHours())+':'+pad(n.getMinutes());if(cur<S.set.remH)return;if(todayXP()>=S.set.goal){S.notifDay=k;save();return}
 const due=dueList().length;const body=streak()>0?`火 Ta série de ${streak()} jour${streak()>1?'s':''} t'attend ! ${due?due+' mots à réviser. ':''}10 minutes de chinois ?`:`学中文 : c'est l'heure de ton chinois ! ${due?due+' mots à réviser.':'Une leçon de 5 minutes ?'}`;
 desk.notification.show({body}).then(()=>{S.notifDay=k;save()}).catch(()=>{})}

/* ================= Actions ================= */
const ACT={
 say:el=>say(el.dataset.t,{slow:!!el.dataset.slow}),
 word:(el,e)=>{e.stopPropagation();openWord(el.dataset.h)},
 next:()=>{const ns=nextStep();if(ns)startStep(ns.u.id,ns.s);else go('examen')},
 step:el=>{const id=+el.dataset.u;startStep(id,unitSteps(id)[+el.dataset.i])},
 onb:el=>{const v=el.dataset.v;if(v==='next')onb.step=1;else if(v==='why'){onb.why=el.dataset.k;onb.step=2}else if(v==='goal'){onb.goal=+el.dataset.g;onb.step=3}else if(v==='zero'){finishOnb();go('tons');return}else if(v==='place'){placement();return}ROUTES.bienvenue()},
 cont:()=>{if(!SES)return;const it=SES.items[SES.i];if(it.type==='intro'||SES.answered){SES.i++;renderItem()}},
 quit:()=>{const m=modal(`${MASCOT(80,'sad')}<h3>Tu pars déjà ?</h3><p class="mute">Ta progression dans cette session sera perdue.</p><div class="row" style="justify-content:center"><button class="btn" data-close>Continuer la session</button><button class="btn ghost" id="qq">Quitter</button></div>`);m.querySelector('#qq').onclick=()=>{m.remove();SES=null;inSession=false;try{writer&&writer.cancelQuiz&&writer.cancelQuiz()}catch(e){}if(!S.onb)finishOnb();route()}},
 choose:el=>{const it=SES.items[SES.i];if(SES.answered)return;const o=it._opts[+el.dataset.i];$$('.opt').forEach((b,i)=>{b.disabled=true;if(it._opts[i].ok)b.classList.add('good')});if(!o.ok)el.classList.add('wrong');if(o.say)say(o.say);else if(it.w&&o.ok&&it.type!=='listen')say(it.type==='cloze'?EX[it.w.h].s:it.w.h);let sol=it.w?solW(it.w):esc(it.o[it.a]);if(it.type==='cloze'){const ex=EX[it.w.h];sol=`<span class="hz" style="font-size:20px">${esc(ex.s.replace(/ /g,''))}</span><div class="mute">${esc(ex.p)}</div>`}answer(o.ok,{sol,given:o.v})},
 pycheck:()=>{const it=SES.items[SES.i];if(SES.answered)return;const v=$('#pyin').value;const r=checkPy(v,it.w.p);say(it.w.h);answer(r>0,{sol:solW(it.w),sub:r===1?'Attention aux tons : ils font partie du mot.':'',given:v})},
 tok:el=>{const it=SES.items[SES.i];if(SES.answered)return;const k=+el.dataset.k;if(el.closest('#pool')){it._ans.push(k);el.classList.add('used');const b=document.createElement('button');b.className='tok';b.dataset.act='tok';b.dataset.k=k;b.innerHTML=el.innerHTML;$('#ans').appendChild(b);const t=it._toks[k].t;if(W[t])say(t)}else{it._ans=it._ans.filter(x=>x!==k);el.remove();document.querySelector(`#pool .tok[data-k="${k}"]`).classList.remove('used')}},
 ordcheck:()=>{const it=SES.items[SES.i];if(SES.answered)return;const got=it._ans.map(k=>it._toks[k].t).join('');const want=toks(it.s).filter(t=>!PUNCT.test(t)).join('');const ok=got===want;say(it.s);answer(ok,{sol:`<span class="hz" style="font-size:22px">${esc(it.s.replace(/ /g,''))}</span>`,sub:esc(it.p),given:got})},
 tfpick:el=>{const it=SES.items[SES.i];if(SES.answered)return;const v=el.dataset.v==='1';const ok=v===it.truth;$$('.opt').forEach(b=>{b.disabled=true;if((b.dataset.v==='1')===it.truth)b.classList.add('good')});if(!ok)el.classList.add('wrong');answer(ok,{sol:`<span class="hz" style="font-size:20px">${esc(it.s.replace(/ /g,''))}</span>`,sub:`= « ${esc(it.real)} »`,given:v?'Vrai':'Faux'})},
 m:el=>{const it=SES.items[SES.i];const side=el.dataset.side,i=+el.dataset.i;if(!it._sel||it._sel.side===side){$$('.match .opt.sel').forEach(b=>b.classList.remove('sel'));el.classList.add('sel');it._sel={side,i,el};if(side==='L')say(it.ws[i].h);return}
  if(it._sel.i===i){[el,it._sel.el].forEach(b=>{b.classList.remove('sel');b.classList.add('good');setTimeout(()=>b.classList.add('gone'),250)});it._left--;sfx(true);if(side==='R')say(it.ws[i].h);it._sel=null;if(it._left===0){SES.ok++;SES.combo++;SES.xp+=10+Math.max(0,10-it._miss*3);S.st.ok++;SES.answered=true;setTimeout(()=>{SES.i++;renderItem()},500)}}
  else{it._miss++;sfx(false);const a=it._sel.el;[el,a].forEach(b=>b.classList.add('wrong'));setTimeout(()=>[el,a].forEach(b=>b.classList.remove('wrong','sel')),500);it._sel=null}},
 whint:()=>{if(writer){try{writer.showOutline()}catch(e){}}},
 wskip:()=>{const it=SES.items[SES.i];try{writer.cancelQuiz();writer.showCharacter()}catch(e){}answer(false,{sol:solW(it.w)})},
 introanim:el=>{const it=SES.items[SES.i];const cs=[...it.w.h].filter(isHan);animChars(cs,el.dataset.c,cs.map((c,i)=>$('#tz'+i)))},
 wmanim:el=>{const bx=$$('#wm-chars .tzg');const cs=bx.map(b=>b.dataset.c);animChars(cs,el.dataset.i==='all'?'all':cs[+el.dataset.i],bx)},
 fav:el=>{const h=el.dataset.h;if(S.fav[h])delete S.fav[h];else S.fav[h]=1;save();el.classList.toggle('on',!!S.fav[h]);el.innerHTML=`${ICON_STAR(S.fav[h])} ${S.fav[h]?'Favori':'Favori ?'}`},
 askword:el=>{const w=W[el.dataset.h];askAI(`Tu es 小李, tuteur de mandarin pour un francophone débutant (niveau A2). Explique en français, en 5 lignes maximum, comment utiliser le mot ${w.h} (${w.p}, « ${w.f} ») : nuance de sens, pièges fréquents, et donne 2 phrases d'exemple simples (caractères, pinyin, traduction). Texte brut, sans markdown.`,$('#wm-ai'))},
 why:()=>{const it=SES.items[SES.i];let ctx='';if(it.w)ctx=`Mot visé : ${it.w.h} (${it.w.p}, « ${it.w.f} »). Type d'exercice : ${it.type}.`;if(it.s)ctx+=` Phrase attendue : ${it.s.replace(/ /g,'')} (${it.p||''}, « ${it.f||it.real||''} »).`;if(it.q)ctx+=` Question : ${it.q}. Bonne réponse : ${it.o[it.a]}.`;askAI(`Tu es 小李, tuteur de mandarin bienveillant. Un apprenant francophone (niveau A2) s'est trompé. ${ctx} Sa réponse : « ${it._given||'?'} ». Explique en français, en 2 ou 3 phrases courtes, pourquoi c'est faux et donne une astuce pour retenir. Texte brut, sans markdown.`,$('#whybox'))},
 spkself:el=>{if(SES.answered)return;quest('speak');S.st.spoken++;answer(el.dataset.v==='1',{noSrs:true})},
 spkrec:async el=>{const out=$('#spk');let txt='';try{dict.onPartial(({text})=>{out.textContent=text});dict.onFinal(({text})=>{txt+=text;out.textContent=txt});const p=dict.start();el.textContent='J\'écoute… (touche pour arrêter)';el.dataset.act='spkstop';await p}catch(e){out.textContent=e&&e.code==='not_granted'?'Micro refusé : utilise l\'auto-évaluation.':'Micro indisponible : utilise l\'auto-évaluation.';el.dataset.act='spkrec'}},
 spkstop:async el=>{const it=SES.items[SES.i];try{await dict.stop()}catch(e){}el.dataset.act='spkrec';el.innerHTML=ICON_MIC+' Parler';const said=hanOnly($('#spk').textContent);const want=hanOnly(it.s);if(!said){$('#spk').textContent='Je n\'ai pas reconnu de chinois. Évalue-toi toi-même.';return}let hit=0;const pool=[...said];for(const c of want){const j=pool.indexOf(c);if(j>=0){hit++;pool.splice(j,1)}}const r=hit/want.length;quest('speak');S.st.spoken++;answer(r>=0.7,{noSrs:true,sol:`Reconnu : <span class="hz">${esc(said)}</span> (${Math.round(r*100)} %)`,sub:r>=0.7?'':'Réécoute lentement et insiste sur les tons.'})},
 tdpick:el=>{if(SES.answered)return;const it=SES.items[SES.i];const n=+el.dataset.n;const ok=n===it.t+1;$$('.tonebtns button').forEach((b,i)=>{b.disabled=true;if(i===it.t)b.classList.add('good')});if(!ok)el.classList.add('wrong');answer(ok,{sol:`<span class="hz">${it.set[1][it.t]}</span> ${setTone(it.set[0],it.t+1)} — ${esc(it.set[2][it.t])} (${it.t+1}e ton)`})},
 rplay:el=>{if(dlgPlaying&&!el.dataset.slow){dlgPlaying=false;try{speechSynthesis.cancel()}catch(e){}return}dlgPlaying=false;setTimeout(()=>playLines(el.dataset.k,+el.dataset.id,!!el.dataset.slow),60)},
 replayq:el=>playLines(el.dataset.k,+el.dataset.id,false),
 rline:el=>{const L=linesOf(el.dataset.k,+el.dataset.id);const l=L[+el.dataset.i];const spk=[...new Set(L.map(x=>x.who))];const b=spk.indexOf(l.who)%2;say(l.s,{pitch:b?0.82:1.12,voice:b})},
 dtog:el=>{const k=el.dataset.k;S.set[k]=S.set[k]===false;save();el.classList.toggle('on',S.set[k]!==false);$('#dl').classList.toggle(k==='dpy'?'hidepy':'hidefr',S.set[k]===false)},
 dlgex:el=>startDlgEx(+el.dataset.d),
 storyq:el=>startStory(+el.dataset.i),
 gpractice:el=>startGrammar(+el.dataset.u),
 gtab:el=>{guideTab=+el.dataset.i;ROUTES.guide()},
 show:el=>{const p=PHRASES[+el.dataset.c][2][+el.dataset.i];modal(`<div class="showbig hz">${esc(p[0].replace(/ /g,''))}</div><div class="py" style="font-size:20px">${pyHTML(p[1])}</div><p class="mute">${esc(p[2])}</p><div class="row" style="justify-content:center">${audioBtn(p[0],'big')}<button class="btn ghost" data-close>Fermer</button></div>`,'show');say(p[0])},
 review:()=>startReview(dueList()),
 weak:()=>{const hs=learned().sort((a,b)=>(S.srs[b].l-S.srs[a].l)||(S.srs[a].ef-S.srs[b].ef)).slice(0,15);startReview(hs)},
 flip:()=>{if(!flashFlip){flashFlip=true;renderFlash()}},
 flipdir:(el,e)=>{e.stopPropagation();flashRev=el.dataset.v==='1';flashFlip=false;renderFlash()},
 rate:el=>{grade(flashQ[flashI],+el.dataset.q);addXP(3);flashI++;flashFlip=false;save();renderFlash()},
 flashagain:()=>ROUTES.cartes(),
 pickc:el=>showChar(el.dataset.c),
 hwanim:()=>{if(!writer)return;$('#hwmsg').textContent='';writer.showCharacter();writer.animateCharacter()},
 hwquiz:()=>{if(!writer)return;$('#hwmsg').textContent='Trace les traits dans l\'ordre.';writer.hideCharacter();writer.quiz({showHintAfterMisses:2,onComplete:d=>{S.st.written++;quest('write');addXP(2);save();checkBadges();$('#hwmsg').textContent=d.totalMistakes===0?'Parfait, aucune erreur ! +2 XP':`Terminé avec ${d.totalMistakes} erreur(s). +2 XP`;updateTop()}})},
 tonedrill:()=>toneDrill(),pairdrill:()=>pairDrill(),dictdrill:()=>dictDrill(),shadow:()=>startShadow(),
 retest:el=>startTest(+el.dataset.u),exam:()=>startExam(),
 chest:()=>{const q=quests();if(!questsDone()||q.claimed)return;q.claimed=true;S.chests++;const gift=30+Math.floor(Math.random()*4)*10;addXP(gift);let fr='';if(S.chests%2===1&&S.freeze<3){S.freeze++;fr='<p><b>+1 protection de série</b> 冰</p>'}save();checkBadges();route();confetti();fanfare();modal(`<div class="chestbig">${CHEST(true)}</div><h2>Coffre ouvert !</h2><p><b>+${gift} XP</b></p>${fr}<button class="btn" data-close>Merci !</button>`)},
 scen:el=>{scen=el.dataset.k;chat=[];ROUTES.parler();sendChat(null)},
 usehint:el=>{const m=chat[+el.dataset.i];const ci=$('#cin');if(ci){ci.value=m.hint;ci.focus()}say(m.hint)},
 dictate:el=>{const ci=$('#cin');if(el.dataset.on){dict.stop().catch(()=>{});return}try{dict.onPartial(({text})=>{ci.placeholder=text});dict.onFinal(({text})=>{ci.value+=text});dict.onState(({state})=>{if(state==='listening'){el.dataset.on='1';el.classList.add('rec')}else{delete el.dataset.on;el.classList.remove('rec')}});dict.start().catch(e=>toast(e&&e.code==='not_granted'?'Micro refusé.':'Micro indisponible.'))}catch(e){}},
 lexf:el=>{lexF.f=el.dataset.f;ROUTES.lexique()},
 pwainstall:async()=>{if(!installEvt)return;installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null;refreshRem()},
 ics:async()=>{if(!downloads){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([icsText()],{type:'text/calendar'}));a.download='rappel-mandarin-a2.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast(isIOS?'Touche « Ajouter tout » pour enregistrer le rappel dans ton calendrier.':'Ouvre le fichier téléchargé pour l\'ajouter à ton agenda.',6000);return}try{await downloads.save({filename:'rappel-mandarin-a2.ics',data:icsText()});toast('Ouvre le fichier téléchargé pour l\'ajouter à ton agenda.',5000)}catch(e){toast(e&&e.code==='declined'?'Téléchargement annulé.':e&&e.code==='host_unavailable'?'Cette app ne peut pas enregistrer de fichier : ouvre le lien dans ton navigateur.':'Téléchargement impossible ici.',5000)}},
 install:async()=>{try{const r=await desk.install.request();if(r==='installed'){deskState='installed';toast('Installation lancée !')}refreshRem()}catch(e){toast('Installation impossible ici.')}},
 openapp:async()=>{try{await desk.install.open()}catch(e){}},
 notiftog:async el=>{if(!S.set.notif){try{const r=await desk.permissions.request(['notifications']);if(r.notifications!=='granted'){toast(r.notifications==='denied'?'Notifications refusées : réactive-les dans les permissions de l\'app.':'Notifications indisponibles.');if(r.notifications==='denied')desk.permissions.manage().catch(()=>{});return}S.set.notif=true;save();desk.notification.show({body:'学中文 : les rappels sont activés ! Rendez-vous chaque jour à '+S.set.remH+'.'}).catch(()=>{})}catch(e){toast('Notifications indisponibles.');return}}else{S.set.notif=false;save()}el.classList.toggle('on',S.set.notif)},
 theme:()=>{S.set.theme=isDark()?'light':'dark';save();applyTheme();rethemeView()},
 settheme:el=>{S.set.theme=el.dataset.v;save();applyTheme();$$('[data-act=settheme]').forEach(b=>b.classList.toggle('on',b.dataset.v===S.set.theme));rethemeView()},
 settog:el=>{const k=el.dataset.k;S.set[k]=!S.set[k];save();el.classList.toggle('on',S.set[k])},
 backup:async()=>{try{await navigator.clipboard.writeText(JSON.stringify(S));toast('Sauvegarde copiée dans le presse-papiers.')}catch(e){toast('Copie impossible ici.')}},
 restore:()=>{const m=modal(`<h3>Restaurer une sauvegarde</h3><textarea class="inp" id="rtx" rows="5" placeholder="Colle ta sauvegarde ici"></textarea><div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost" data-close>Annuler</button><button class="btn" id="rok">Restaurer</button></div>`);m.querySelector('#rok').onclick=()=>{try{const R=JSON.parse(m.querySelector('#rtx').value);if(!R||typeof R!=='object'||!R.srs)throw 0;S=hydrate(R);save();applyTheme();m.remove();toast('Progression restaurée.');route()}catch(e){toast('Sauvegarde invalide.')}}},
 reset:()=>{const m=modal(`<h3>Tout réinitialiser ?</h3><p class="mute">XP, mots appris, sceaux : tout sera effacé. Impossible d'annuler.</p><div class="row" style="justify-content:center"><button class="btn ghost" data-close>Annuler</button><button class="btn" id="rz">Effacer</button></div>`);m.querySelector('#rz').onclick=()=>{S=fresh();onb={step:0,why:'',goal:50};save();m.remove();go('accueil')}}
};
document.addEventListener('click',e=>{const an=e.target.closest('a[href^="#"]');if(an&&!an.dataset.act&&an.getAttribute('href')===(location.hash||'#accueil')){e.preventDefault();$$('.modal').forEach(m=>m.remove());route();return}const el=e.target.closest('[data-act]');if(!el)return;const a=ACT[el.dataset.act];if(!a||el.tagName==='SELECT'||el.tagName==='INPUT')return;if(el.tagName==='A')e.preventDefault();if(el.disabled)return;a(el,e)});
window.addEventListener('hashchange',()=>$$('.modal').forEach(m=>m.remove()));
document.addEventListener('change',e=>{const el=e.target;if(el.dataset.act==='setgoal'){S.set.goal=+el.value;save()}if(el.dataset.act==='setrem'){S.set.remH=el.value;S.notifDay='';save();refreshRem()}});
document.addEventListener('input',e=>{const el=e.target;if(el.dataset.act==='setrate'){S.set.rate=+el.value;$('#ratev').textContent=S.set.rate.toFixed(2);save()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const m=$$('.modal').pop();if(m){m.remove();return}}if(!SES||$('.modal')||e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;const it=SES.items[SES.i];if(!it)return;if(e.key==='Enter'){if(it.type==='intro'||SES.answered){e.preventDefault();ACT.cont()}}else if(/^[1-4]$/.test(e.key)&&!SES.answered){const b=$$('.opts .opt, .tonebtns button')[+e.key-1];if(b&&!b.disabled)b.click()}});

ROUTES.examen=()=>{VIEW().innerHTML=`<div class="wrap"><h1>Examen blanc A2</h1><p class="sub">30 questions tirées de tout le programme : vocabulaire, tons, écoute, phrases, compréhension de dialogues et d'histoires, écriture. 80 % de réponses justes = niveau A2 en vue.</p>${S.st.exam?`<p>Meilleur score : <b>${S.st.exam} %</b></p>`:''}<div class="card empty">${MASCOT(90)}<h3>Prêt ?</h3><p class="mute">Passe-le une première fois pour te situer, puis toutes les 5 unités. Pas de seconde chance sur les erreurs : c'est un vrai test.</p><button class="btn big" data-act="exam">Commencer l'examen</button></div></div>`};

/* ================= Démarrage ================= */
applyFreeze();
route();
(async()=>{if(!window.claude||!window.claude.use)return;
 window.claude.use('tts').then(t=>{tts=t}).catch(()=>{});
 window.claude.use('dictation').then(d=>{dict=d;if(route.cur==='parler'&&!inSession)ROUTES.parler()}).catch(()=>{});
 window.claude.use('sample').then(s=>{sample=s;if(route.cur==='parler'&&!inSession)ROUTES.parler()}).catch(()=>{});
 window.claude.use('downloads').then(d=>{downloads=d;refreshRem()}).catch(()=>{});
 window.claude.use('desktop').then(async d=>{desk=d;if(!d)return;if(d.notification){d.app.dock.setIcon(drawIcon()).catch(()=>{});remTick();setInterval(remTick,60000)}else{try{deskState=await d.install.state()}catch(e){}}refreshRem()}).catch(()=>{});
 initDB();
})();
loadStrokes().catch(()=>{});
if(PWA){try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}
setInterval(()=>{if(!inSession)updateTop()},60000);
})();
