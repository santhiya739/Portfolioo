import {useEffect,useRef,useState} from 'react';
import {me,projects,skills,extraSkills,steps,certs,numbers} from './data.js';
import portrait from './assets/portrait.jpeg';

const chips=skills.flatMap(([,l])=>l).concat(extraSkills);
const navItems=[['about','About'],['projects','Work'],['journey','Journey'],['skills','Toolbox'],['milestones','Milestones']];

/* reveal on scroll */
function useReveal(){useEffect(()=>{const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.2});document.querySelectorAll('.rv').forEach(n=>io.observe(n));return()=>io.disconnect();},[]);}

/* scroll progress + active section */
function useScroll(){
 const [p,setP]=useState(0);const [active,setActive]=useState('');
 useEffect(()=>{
  const f=()=>{const h=document.documentElement;setP(h.scrollTop/(h.scrollHeight-h.clientHeight||1));
   let a='';navItems.forEach(([id])=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.4)a=id;});setActive(a);};
  f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f);},[]);
 return [p,active];
}

/* count up when visible */
function Counter({to,suffix=''}){
 const ref=useRef(null);const [v,setV]=useState(0);
 useEffect(()=>{const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();const t0=performance.now();
  const tick=t=>{const k=Math.min((t-t0)/1400,1);setV(Math.round(to*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);},{threshold:.6});
  io.observe(ref.current);return()=>io.disconnect();},[to]);
 return <span ref={ref}>{v}{suffix}</span>;
}

/* custom glow cursor (desktop only) */
function Glow(){
 const r=useRef(null);
 useEffect(()=>{if(matchMedia('(pointer:coarse)').matches)return;
  let x=0,y=0,cx=0,cy=0,raf;const m=e=>{x=e.clientX;y=e.clientY;};
  const loop=()=>{cx+=(x-cx)*.15;cy+=(y-cy)*.15;if(r.current)r.current.style.transform=`translate(${cx-150}px,${cy-150}px)`;raf=requestAnimationFrame(loop);};
  addEventListener('pointermove',m);loop();return()=>{removeEventListener('pointermove',m);cancelAnimationFrame(raf);};},[]);
 return <div ref={r} className="glow"/>;
}

function Hero({first}){
 const wrap=useRef(null);
 const onMove=e=>{const b=wrap.current.getBoundingClientRect();const x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
  wrap.current.style.setProperty('--rx',(-y*10).toFixed(2)+'deg');wrap.current.style.setProperty('--ry',(x*14).toFixed(2)+'deg');
  wrap.current.style.setProperty('--tx',(x*18).toFixed(1)+'px');wrap.current.style.setProperty('--ty',(y*10).toFixed(1)+'px');};
 const onLeave=()=>['--rx','--ry','--tx','--ty'].forEach(k=>wrap.current.style.removeProperty(k));
 return <section className="hero" onPointerMove={onMove} onPointerLeave={onLeave}>
  <div className="hero-t">
   <span className="hi">Hi there, I'm <i className="wave">👋</i></span>
   <h1 aria-label={first}>{[...first].map((c,i)=><span key={i} className="ch" style={{'--i':i}}>{c}</span>)}</h1>
   <svg className="scribble" viewBox="0 0 300 20" preserveAspectRatio="none"><path d="M3 14C60 4 120 4 180 11S270 14 297 6" pathLength="1"/></svg>
   <p><b>{me.role.join(' ')}</b> <span className="spark">✦</span> I build database-driven web apps with Laravel, PHP and MySQL, from the first pixel to the last query.</p>
   <div className="stats"><div><b><Counter to={3}/></b>Projects</div><div><b><Counter to={9} suffix="+"/></b>Skills</div><div><b><Counter to={3}/></b>Languages</div></div>
   <div className="btns"><a className="btn" href="#projects">See my work →</a><a className="btn o" href="#contact">Message me</a></div>
  </div>
  <div className="hero-p" ref={wrap}>
   <div className="note">move your cursor,<br/>I'll look at it!<svg viewBox="0 0 80 50"><path d="M4 8C30 0 62 14 70 42m0 0-12-6m12 6 3-13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></div>
   <i className="blob"/><i className="dot d1"/><i className="dot d2"/>
   <img src={portrait} alt={me.name}/>
  </div>
 </section>;
}

function Journey(){
 const sec=useRef(null),path=useRef(null),av=useRef(null);
 useEffect(()=>{const L=path.current.getTotalLength();
  const f=()=>{const b=sec.current.getBoundingClientRect();const k=Math.max(0,Math.min(1,(innerHeight*.6-b.top)/b.height));
   path.current.style.strokeDasharray=L;path.current.style.strokeDashoffset=L*(1-k);
   const pt=path.current.getPointAtLength(L*k);av.current.style.left=pt.x+'%';av.current.style.top=pt.y/10+'%';
   sec.current.querySelectorAll('.st').forEach((s,i)=>s.classList.toggle('on',k>(i+.3)/steps.length));};
  f();addEventListener('scroll',f,{passive:true});addEventListener('resize',f);return()=>{removeEventListener('scroll',f);removeEventListener('resize',f);};},[]);
 return <section id="journey" className="journey" ref={sec}>
  <h2 className="rv">The story <em>so far</em></h2>
  <div className="tl">
   <svg viewBox="0 0 100 1000" preserveAspectRatio="none"><path className="ghost" d="M50 0C38 120 62 220 50 330S38 560 50 660 62 880 50 1000" vectorEffect="non-scaling-stroke"/><path ref={path} d="M50 0C38 120 62 220 50 330S38 560 50 660 62 880 50 1000" vectorEffect="non-scaling-stroke"/></svg>
   <div className="av" ref={av}><img src={portrait} alt=""/></div>
   {steps.map(([y,t,d],i)=><div key={y} className={'st '+(i%2?'r':'l')}><b>{y}</b><h3>{t}</h3><p>{d}</p></div>)}
   <figure className="polaroid"><i className="tape"/><img src={portrait} alt=""/><figcaption>so proud of this one</figcaption></figure>
  </div>
 </section>;
}

function Toolbox(){
 const box=useRef(null);
 const onMove=e=>{const b=box.current.getBoundingClientRect();
  box.current.querySelectorAll('.chip').forEach(c=>{const r=c.getBoundingClientRect();const dx=r.left+r.width/2-e.clientX,dy=r.top+r.height/2-e.clientY;const d=Math.hypot(dx,dy);
   if(d<130){const f=(130-d)/130*38;c.style.setProperty('--mx',dx/d*f+'px');c.style.setProperty('--my',dy/d*f+'px');}else{c.style.setProperty('--mx','0px');c.style.setProperty('--my','0px');}});};
 const reset=()=>box.current.querySelectorAll('.chip').forEach(c=>{c.style.setProperty('--mx','0px');c.style.setProperty('--my','0px');});
 return <section id="skills" className="skills rv">
  <span className="tag">Toolbox</span><h2>Things I'm <em>good at</em></h2>
  <div className="cloud" ref={box} onPointerMove={onMove} onPointerLeave={reset}>
   {chips.map((c,i)=><span key={c} className={'chip k'+(i%3)} style={{'--r':((i*37)%11-5)+'deg','--t':(3+i%4)+'s','--dl':(i%5)*.3+'s'}}>{c}</span>)}
  </div>
 </section>;
}

export default function App(){
 useReveal();
 const [p,active]=useScroll();
 const [load,setLoad]=useState(true);
 useEffect(()=>{const t=setTimeout(()=>setLoad(false),1500);return()=>clearTimeout(t);},[]);
 const first=me.name.split(' ')[0];const Name=first[0].toUpperCase()+first.slice(1);
 return <>
 <div className={'loader'+(load?'':' off')}><span>{first.toLowerCase()}<i>.</i></span></div>
 <div className="bar" style={{transform:`scaleX(${p})`}}/><Glow/>
 <header className="nav"><a href="#top" className="logo"><img src={portrait} alt=""/>{first.toLowerCase()}.</a>
  <nav>{navItems.map(([id,l])=><a key={id} href={'#'+id} className={active===id?'act':''}>{l}</a>)}<a className="cta" href="#contact">Let's chat ✦</a></nav></header>
 <main id="top">
  <Hero first={Name}/>
  <section id="about" className="about">
   <div className="stack rv"><img className="c4" src={portrait} alt=""/><img className="c3" src={portrait} alt=""/><img className="c2" src={portrait} alt=""/>
    <figure className="c1"><img src={portrait} alt=""/><figcaption><small>I'm a</small>Web Developer</figcaption></figure></div>
   <div className="rv"><span className="tag">About me</span><h2>A little <em>about me</em></h2><p>Hi! I'm {first}. {me.about}</p>
    <div className="facts">{me.facts.map(([k,v],i)=><div key={k} style={{'--d':i*.08+'s'}}><small>{k}</small><b>{v}</b></div>)}</div></div>
  </section>
  <section id="projects" className="projects">
   <span className="tag rv">Work</span><h2 className="rv">Things I've <em>made</em></h2>
   <div className="grid">{projects.map((p,i)=><article key={p.name} className="card rv" style={{'--d':i*.12+'s'}}>
    <div className="im"><img src={p.img} alt={p.name}/></div><div className="cb"><small>{p.kind}</small><h3>{p.name}</h3><p>{p.desc}</p><p className="rl">{p.role}</p>
    <div className="tags">{p.stack.split(' · ').map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div>
  </section>
  <Journey/>
  <Toolbox/>
  <section id="milestones" className="miles">
   <span className="tag rv">Milestones</span><h2 className="rv">Certificate <em>wall</em></h2>
   <div className="wall">{certs.map((c,i)=><div key={i} className="cert rv" style={{'--d':i*.1+'s','--r':(i%2?2:-2)+'deg'}}><span className="seal">★</span><small>{c.year}</small><h3>{c.title}</h3><p>{c.org}</p></div>)}</div>
  </section>
  <section className="nums rv">
   <span className="tag">Numbers</span><h2>By the <em>numbers</em></h2>
   <div className="ng">{numbers.map(([n,s,l])=><div key={l}><b><Counter to={n} suffix={s}/></b><span>{l}</span></div>)}</div>
  </section>
  <section id="contact" className="contact">
   <div className="cc rv"><div><span className="tag w">Contact</span><h2>Let's be friends!</h2><p>Looking for a 6-month web development internship. Say hi, I reply fast.</p>
    <a className="mail" href={'mailto:'+me.email}>{me.email}</a>
    <div className="btns"><a className="btn w" href={me.github} target="_blank" rel="noreferrer">GitHub ↗</a><a className="btn o w" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div>
    <img src={portrait} alt=""/></div>
   <footer>© 2026 {me.name}</footer>
  </section>
 </main></>;
}
