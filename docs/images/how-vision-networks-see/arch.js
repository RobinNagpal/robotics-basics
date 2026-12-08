(()=>{
const NS='http://www.w3.org/2000/svg';
const el=(t,a,p,x)=>{const e=document.createElementNS(NS,t);for(const k in a)if(a[k]!=null)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;p.appendChild(e);return e;};
const h=(t,a,p,x)=>{const e=document.createElement(t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e;};
const st=document.createElement('style');
st.textContent=`.ab{transition:opacity .4s}.ab.fo>rect{stroke-width:1.6}
.actl{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:6px 0 10px}
.adots{margin-left:auto;font-size:14px;color:var(--text-secondary);letter-spacing:3px}
.attl{font-size:16px;font-weight:500;margin:0 0 4px}
.arow{display:grid;grid-template-columns:120px minmax(0,1fr);gap:10px;padding:8px 0;border-top:.5px solid var(--border)}
.alb{font-size:13px;color:var(--text-secondary)}.atx{font-size:15px;line-height:1.6}
@media (max-width:520px){.arow{grid-template-columns:minmax(0,1fr);gap:2px}}
@media (prefers-reduced-motion:no-preference){.flow{stroke-dasharray:6 6;animation:afl 1s linear infinite}@keyframes afl{to{stroke-dashoffset:-12}}}
.nd{cursor:pointer}.nd:focus-visible{outline:none}.nd:focus-visible circle{stroke:var(--fill-accent);stroke-width:2}
.leg{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;color:var(--text-secondary);margin:4px 0}
.leg span{display:flex;align-items:center;gap:6px}
.info{background:var(--bg-neutral);border-radius:var(--radius);padding:12px 16px;margin:8px 0}
.info b{font-weight:500;font-size:15px}.info p{margin:6px 0 0;font-size:14px;line-height:1.6}
button[aria-pressed=true]{border-color:var(--fill-accent);background:var(--bg-accent);color:var(--text-accent)}`;
document.head.appendChild(st);
const marker=svg=>{if(svg.querySelector('#arrow'))return;const d=el('defs',{},svg);const m=el('marker',{id:'arrow',viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:6,markerHeight:6,orient:'auto-start-reverse'},d);el('path',{d:'M2 1L8 5L2 9',fill:'none',stroke:'context-stroke','stroke-width':1.5,'stroke-linecap':'round','stroke-linejoin':'round'},m);};
const icon=(b,i,t)=>{b.innerHTML='';const e=h('i',{class:'ti ti-'+i,'aria-hidden':'true'},b);b.append(' '+t);};

window.Arch=o=>{
const svg=document.getElementById(o.svg);marker(svg);
const gG=el('g',{},svg),gL=el('g',{},svg),gF=el('g',{},svg),gB=el('g',{},svg);
(o.groups||[]).forEach(b=>{el('rect',{x:b.x,y:b.y,width:b.w,height:b.h,rx:10,fill:'none',stroke:'var(--text-muted)','stroke-dasharray':'5 4','stroke-width':1},gG);if(b.t)el('text',{class:'ts',x:b.x+10,y:b.y+16},gG,b.t);});
const B={};
for(const id in o.blocks){const b=o.blocks[id];const g=el('g',{class:(b.c||'c-gray')+' ab'},gB);el('rect',{x:b.x,y:b.y,width:b.w,height:b.h,rx:6,'stroke-width':0.5},g);
const cx=b.x+b.w/2,cy=b.y+b.h/2;
if(b.s){el('text',{class:'th',x:cx,y:cy-8,'text-anchor':'middle','dominant-baseline':'central'},g,b.t);el('text',{class:'ts',x:cx,y:cy+9,'text-anchor':'middle','dominant-baseline':'central'},g,b.s);}
else el('text',{class:'th',x:cx,y:cy,'text-anchor':'middle','dominant-baseline':'central'},g,b.t);B[id]=g;}
const P=l=>{if(l.d)return l.d;const a=o.blocks[l.a],b=o.blocks[l.b];
if(l.side==='r'){const x1=a.x+a.w,y1=a.y+a.h/2,x2=b.x-2,y2=b.y+b.h/2;return `M${x1} ${y1} L${x2} ${y2}`;}
const x1=a.x+a.w/2+(l.ox||0),y1=a.y+a.h,x2=b.x+b.w/2+(l.ix||0),y2=b.y-2;
if(Math.abs(x1-x2)<2)return `M${x1} ${y1} L${x2} ${y2}`;const ym=l.ym||(y1+y2)/2;return `M${x1} ${y1} L${x1} ${ym} L${x2} ${ym} L${x2} ${y2}`;};
const L=o.links.map(l=>{const d=P(l);el('path',{d,fill:'none',stroke:l.col||'var(--text-secondary)','stroke-width':1.2,'stroke-dasharray':l.dash?'4 3':null,'marker-end':'url(#arrow)'},gL);return {a:l.a,b:l.b,d};});
const ctl=h('div',{class:'actl'});svg.after(ctl);
const bk=h('button',{},ctl);icon(bk,'arrow-left','Back');const nx=h('button',{},ctl);icon(nx,'arrow-right','Next');const pl=h('button',{},ctl);icon(pl,'player-play','Play');
const dots=h('span',{class:'adots'},ctl);
const pan=h('div',{});ctl.after(pan);const ttl=h('p',{class:'attl'},pan);
const lab=o.labels||['What happens','Shape and numbers','Why it matters'];
const D=lab.map(t=>{const r=h('div',{class:'arow'},pan);h('span',{class:'alb'},r,t);return h('span',{class:'atx'},r);});
let s=0,tm=null;
const show=()=>{const S=o.steps[s];const done=new Set();o.steps.slice(0,s).forEach(x=>x.on.forEach(i=>done.add(i)));
for(const id in B){const f=S.on.includes(id);B[id].style.opacity=f?1:done.has(id)?0.7:0.22;B[id].classList.toggle('fo',f);}
gF.innerHTML='';L.forEach(l=>{if(S.on.includes(l.b)&&(done.has(l.a)||S.on.includes(l.a)))el('path',{d:l.d,fill:'none',stroke:'#EF9F27','stroke-width':2.6,class:'flow'},gF);});
ttl.textContent=S.t;[S.a,S.b,S.c].forEach((v,i)=>{D[i].textContent=v||'';D[i].parentNode.style.display=v?'':'none';});
dots.textContent=(s+1)+' / '+o.steps.length;};
nx.addEventListener('click',()=>{s=(s+1)%o.steps.length;show();});
bk.addEventListener('click',()=>{s=(s+o.steps.length-1)%o.steps.length;show();});
pl.addEventListener('click',()=>{if(tm){clearInterval(tm);tm=null;icon(pl,'player-play','Play');}else{tm=setInterval(()=>{s=(s+1)%o.steps.length;show();},o.ms||5500);icon(pl,'player-pause','Pause');}});
show();
};

window.Net=o=>{
const svg=document.getElementById(o.svg);marker(svg);
const gE=el('g',{},svg),gH=el('g',{},svg),gN=el('g',{},svg),gT=el('g',{},svg);
const N={};o.nodes.forEach(n=>N[n.id]=n);
const TY=o.types;
(o.texts||[]).forEach(t=>el('text',{class:t.c||'ts',x:t.x,y:t.y,'text-anchor':t.a||'middle','dominant-baseline':'central'},gT,t.t));
const leg=h('div',{class:'leg'});svg.after(leg);
for(const k in TY){if(!TY[k].l)continue;const s=h('span',{},leg);const v=document.createElementNS(NS,'svg');v.setAttribute('width',24);v.setAttribute('height',8);el('line',{x1:0,y1:4,x2:24,y2:4,stroke:TY[k].col,'stroke-width':1.6,'stroke-dasharray':TY[k].dash?'4 3':null},v);s.appendChild(v);s.append(TY[k].l);}
{const s=h('span',{},leg);const v=document.createElementNS(NS,'svg');v.setAttribute('width',24);v.setAttribute('height',8);el('line',{x1:0,y1:4,x2:24,y2:4,stroke:'#D85A30','stroke-width':2.4},v);s.appendChild(v);s.append('Arrows into the selected node');}
const ctl=h('div',{class:'actl'});leg.after(ctl);
const pl=h('button',{},ctl);icon(pl,'player-play','Step through the layers');
const info=h('div',{class:'info'});ctl.after(info);const it=h('b',{},info);const ib=h('p',{},info);
const seg=(e,at,p)=>{const A=N[e.a],B=N[e.b],bw=TY[e.ty].bow,bx=TY[e.ty].bowx;if(bw||bx){const mx=(A.x+B.x)/2+(bx||0),my=(A.y+B.y)/2-(bw||0);return el('path',{d:`M${A.x} ${A.y} Q${mx} ${my} ${B.x} ${B.y}`,fill:'none',...at},p);}return el('line',{x1:A.x,y1:A.y,x2:B.x,y2:B.y,...at},p);};
const base=()=>{gE.innerHTML='';gN.innerHTML='';
o.edges.forEach(e=>{const t=TY[e.ty];seg(e,{stroke:t.col,'stroke-width':t.wd||0.8,opacity:t.op||0.3,'stroke-dasharray':t.dash?'4 3':null},gE);});
o.nodes.forEach(n=>{const g=el('g',{class:'nd',tabindex:0,role:'button','aria-label':n.al||n.id},gN);el('circle',{cx:n.x,cy:n.y,r:n.r||8,class:n.c||'c-gray','stroke-width':0.6},g);
const v=o.val?o.val(n.id):null;if(v!=null)el('circle',{cx:n.x,cy:n.y,r:n.r||8,fill:n.f||'#EF9F27',opacity:(Math.max(0,Math.min(1,v))*0.9).toFixed(2),'pointer-events':'none'},g);
if(n.t)el('text',{class:'ts',x:n.x+(n.tx||0),y:n.y+(n.ty||0),'text-anchor':n.ta||'middle','dominant-baseline':'central'},g,n.t);
const go=()=>{stop();sel(n.id);};g.addEventListener('click',go);g.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go();}});});};
let cur=o.start,tm=null,li=0;
const ring=(id,w)=>{const n=N[id];el('circle',{cx:n.x,cy:n.y,r:(n.r||8)+3.5,fill:'none',stroke:'#D85A30','stroke-width':w},gH);};
const hl=ids=>{gH.innerHTML='';const S=new Set(ids);o.edges.filter(e=>S.has(e.b)).forEach(e=>{seg(e,{stroke:'#D85A30','stroke-width':e.w?(0.8+e.w*3).toFixed(1):2,opacity:0.9,'stroke-dasharray':TY[e.ty].dash?'4 3':null},gH);ring(e.a,1.4);});ids.forEach(i=>ring(i,2.4));};
const sel=id=>{cur=id;hl([id]);const [t,b]=o.info(id);it.textContent=t;ib.textContent=b;if(o.onSel)o.onSel(id);};
const stop=()=>{if(tm){clearInterval(tm);tm=null;icon(pl,'player-play','Step through the layers');}};
const tick=()=>{const L=o.layers[li];hl(L.ids);it.textContent=L.t;ib.textContent=L.b;li=(li+1)%o.layers.length;};
pl.addEventListener('click',()=>{if(tm){stop();return;}li=0;tick();tm=setInterval(tick,o.ms||2600);icon(pl,'player-pause','Pause');});
base();sel(cur);
return {refresh:()=>{base();sel(cur);},sel};
};
})();
