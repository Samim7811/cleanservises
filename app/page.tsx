"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, BadgeCheck, CalendarDays, Check, CheckCircle2, ChevronDown, Clock3, Home, Menu, Minus, Plus, ShieldCheck, Sparkles, Star, Waves, X, Zap } from "lucide-react";

const services = [
  {name:"Home Cleaning",desc:"A complete refresh for the spaces you live in.",price:119,icon:Home,tag:"MOST POPULAR"},
  {name:"Deep Cleaning",desc:"The detailed top-to-bottom treatment your home deserves.",price:189,icon:Sparkles},
  {name:"Move In / Move Out",desc:"Leave it spotless. Arrive to a fresh start.",price:229,icon:ArrowRight},
  {name:"Office Cleaning",desc:"A cleaner workplace for a sharper workday.",price:149,icon:Zap},
  {name:"Kitchen Cleaning",desc:"Grease, grime and hard-to-reach corners handled.",price:89,icon:Waves},
  {name:"Bathroom Cleaning",desc:"A hygienic, sparkling finish from tile to tap.",price:79,icon:ShieldCheck},
  {name:"Apartment Cleaning",desc:"Thoughtful cleaning for every size of apartment.",price:99,icon:Home},
  {name:"Airbnb Turnover",desc:"Guest-ready spaces, with reliable turnaround.",price:109,icon:CalendarDays},
  {name:"Post-Construction",desc:"Fine dust and renovation mess, taken care of.",price:249,icon:Sparkles},
  {name:"Carpet Cleaning",desc:"Lift everyday dirt and bring carpets back to life.",price:99,icon:Waves},
  {name:"Window Cleaning",desc:"A clearer view with streak-free glass.",price:69,icon:CheckCircle2},
  {name:"Recurring Cleaning",desc:"A consistently fresh home on your schedule.",price:99,icon:Clock3}
];
const faqs = [
  ["Do I need to be home during the cleaning?","Not at all. You can arrange access instructions during booking. Our team will follow the details you provide."],
  ["Do you bring your own supplies?","Yes. Our cleaners arrive with professional equipment and standard cleaning supplies."],
  ["Can I customize my cleaning?","Absolutely. Add-on options let you tailor the visit to your space and priorities."],
  ["How do I reschedule?","Contact our team using the details provided after your booking request. We recommend giving as much notice as possible."]
];

export default function HomePage() {
  const [mobileOpen,setMobileOpen] = useState(false);
  const [selected,setSelected] = useState("Home Cleaning");
  const [extras,setExtras] = useState<string[]>([]);
  const [beds,setBeds] = useState(2);
  const [baths,setBaths] = useState(1);
  const [frequency,setFrequency] = useState("One-time");
  const [faq,setFaq] = useState<number|null>(0);
  const [submitted,setSubmitted] = useState(false);
  const [form,setForm] = useState({name:"",email:"",phone:"",address:"",apt:"",city:"",state:"",date:"",zip:"",notes:""});
  const [before,setBefore] = useState(50);
  const current = services.find(s=>s.name===selected) ?? services[0];
  const total = useMemo(()=>Math.round((current.price + Math.max(0,beds-2)*12 + Math.max(0,baths-1)*10 + extras.reduce((sum,e)=>sum+({"Inside fridge":25,"Inside oven":25,"Interior windows":30,"Laundry":20}[e]??0),0)) * (frequency==="Weekly"?0.8:frequency==="Biweekly"?0.88:frequency==="Monthly"?0.93:1)),[current,beds,baths,extras,frequency]);
  const toggleExtra=(item:string)=>setExtras(old=>old.includes(item)?old.filter(x=>x!==item):[...old,item]);
  const nav=(id:string)=>{setMobileOpen(false);document.getElementById(id)?.scrollIntoView({behavior:"smooth"});};
  const submit=(e:React.FormEvent)=>{e.preventDefault();setSubmitted(true);};
  return <main>
    <div className="announcement"><span className="pulse"/> YOUR SPACE, OUR PASSION <span className="announce-divider">✳</span> BOOK YOUR FIRST CLEAN TODAY</div>
    <header className="header"><a className="brand" href="#"><span className="brand-mark"><Sparkles size={20}/></span><span>sparkle<span>pro.</span></span></a>
      <nav className={mobileOpen?"nav nav-open":"nav"}><button onClick={()=>nav("services")}>Services</button><button onClick={()=>nav("difference")}>Why SparklePro</button><button onClick={()=>nav("reviews")}>Reviews</button><button onClick={()=>nav("faq")}>FAQs</button><button className="mobile-book" onClick={()=>nav("booking")}>Get a free quote <ArrowRight size={16}/></button></nav>
      <button className="header-cta" onClick={()=>nav("booking")}>Get a free quote <ArrowRight size={16}/></button>
      <button className="menu-btn" aria-label="Toggle menu" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<X/>:<Menu/>}</button>
    </header>

    <section className="hero">
      <div className="hero-grid"/>
      <div className="hero-copy"><div className="eyebrow"><span/> THE CLEAN YOU CAN FEEL</div>
        <h1>Come home<br/>to <em>happy.</em></h1>
        <p className="hero-sub">More than clean. A little more calm, a little more time, and a whole lot more room to enjoy life.</p>
        <div className="hero-actions"><button className="btn-primary" onClick={()=>nav("booking")}>Book your clean <ArrowRight size={18}/></button><button className="text-link" onClick={()=>nav("services")}>Explore services <ArrowDown size={16}/></button></div>
        <div className="hero-proof"><div className="avatar-stack"><i>J</i><i>M</i><i>A</i><i>+</i></div><div><div className="stars">★★★★★ <b>4.9/5</b></div><small>Making spaces shine, one home at a time</small></div></div>
      </div>
      <div className="hero-visual"><div className="hero-photo"><div className="photo-overlay"/><div className="floating-note note-top"><span className="note-icon"><Sparkles size={17}/></span><span><b>Fresh feels good.</b><small>Every single time.</small></span></div><div className="floating-note note-bottom"><div className="check-circle"><Check size={16}/></div><span><b>It's all taken care of</b><small>So you can get back to you.</small></span></div><div className="hero-stamp"><span>THE</span><b>SPARKLE<br/>STANDARD</b><Sparkles size={18}/></div></div><div className="visual-caption"><span>01 / A FRESH START</span><span>MADE FOR YOUR EVERYDAY</span></div></div>
      <div className="hero-bottom"><span>HOME • OFFICE • EVERYWHERE</span><span>SCROLL TO DISCOVER <ArrowDown size={14}/></span></div>
    </section>

    <section className="trust-strip"><div><ShieldCheck/><span><b>Carefully vetted pros</b><small>People you can feel good about</small></span></div><div><BadgeCheck/><span><b>Consistent quality</b><small>Thoughtful work, every visit</small></span></div><div><Clock3/><span><b>On your schedule</b><small>Cleaning that fits your life</small></span></div><div><Sparkles/><span><b>Happiness, guaranteed</b><small>We want you to love the result</small></span></div></section>

    <section className="section services-section" id="services"><div className="section-head"><div><div className="eyebrow dark"><span/> WHAT WE DO BEST</div><h2>A clean for every<br/><em>kind of day.</em></h2></div><p>From the everyday reset to the big fresh start, we bring the right kind of clean to every corner of your world.</p></div>
      <div className="services-grid">{services.map((s,i)=>{const Icon=s.icon;return <button className="service-card" key={s.name} onClick={()=>{setSelected(s.name);nav("booking");}}><div className="service-top"><span className="service-icon"><Icon size={22}/></span><span className="service-number">0{i+1}</span></div>{s.tag&&<span className="popular-tag">{s.tag}</span>}<h3>{s.name}</h3><p>{s.desc}</p><div className="service-foot"><span>From <b>${s.price}</b></span><span className="circle-arrow"><ArrowRight size={16}/></span></div></button>})}</div>
    </section>

    <section className="difference" id="difference"><div className="difference-image"><div className="image-label"><Sparkles size={15}/> THE LITTLE DETAILS MATTER</div><div className="difference-note"><b>Goodbye mess.</b><br/><em>Hello, breathing room.</em></div></div><div className="difference-copy"><div className="eyebrow"><span/> THE SPARKLEPRO DIFFERENCE</div><h2>We don't just<br/>clean. We <em>care.</em></h2><p className="difference-intro">Your home is your happy place. We treat it that way—with dependable people, thoughtful details and a standard that never cuts corners.</p><div className="benefit-list"><div><span><Check/></span><p><b>People-first service</b><small>Friendly, respectful professionals who care about your space.</small></p></div><div><span><Check/></span><p><b>Detail-minded cleaning</b><small>We focus on the little things that make a big difference.</small></p></div><div><span><Check/></span><p><b>Easy from start to sparkle</b><small>Simple booking and clear communication at every step.</small></p></div></div><button className="btn-lime" onClick={()=>nav("booking")}>Let's get started <ArrowRight size={17}/></button></div></section>

    <section className="quote-section" id="booking"><div className="quote-intro"><div className="eyebrow dark"><span/> YOUR SPACE, YOUR WAY</div><h2>Let's make it<br/><em>sparkle.</em></h2><p>Build your clean in a few quick steps. Choose the service, make it yours, and send us your details for a personalized confirmation.</p><div className="quote-assurance"><ShieldCheck/><span><b>No pressure. Just a fresh start.</b><small>Estimate is shown before you send a request.</small></span></div><div className="quote-doodle">✳</div></div>
      <div className="quote-card"><div className="quote-card-head"><div><span>01 — YOUR CLEANING PLAN</span><h3>Build your estimate</h3></div><span className="live-pill"><i/> LIVE ESTIMATE</span></div>
        <div className="field-label">Choose a service</div><div className="service-select">{services.slice(0,6).map(s=><button key={s.name} className={selected===s.name?"selected":""} onClick={()=>setSelected(s.name)}>{s.name}</button>)}</div>
        <div className="counter-row"><div><b>Bedrooms</b><small>How many bedrooms?</small></div><div className="counter"><button onClick={()=>setBeds(Math.max(0,beds-1))}><Minus size={14}/></button><b>{beds}</b><button onClick={()=>setBeds(beds+1)}><Plus size={14}/></button></div></div>
        <div className="counter-row"><div><b>Bathrooms</b><small>How many bathrooms?</small></div><div className="counter"><button onClick={()=>setBaths(Math.max(0,baths-1))}><Minus size={14}/></button><b>{baths}</b><button onClick={()=>setBaths(baths+1)}><Plus size={14}/></button></div></div>
        <div className="field-label">Make it extra special</div><div className="extras">{["Inside fridge","Inside oven","Interior windows","Laundry"].map(x=><button key={x} className={extras.includes(x)?"extra active":"extra"} onClick={()=>toggleExtra(x)}>{extras.includes(x)?<Check size={14}/>:<Plus size={14}/>} {x}</button>)}</div>
        <div className="field-label">How often?</div><div className="frequency">{["One-time","Weekly","Biweekly","Monthly"].map(x=><button key={x} className={frequency===x?"active":""} onClick={()=>setFrequency(x)}>{x}</button>)}</div>
        <div className="estimate"><div><span>YOUR ESTIMATED TOTAL</span><small>Final quote may vary by home size and condition</small></div><strong>${total}<small> USD</small></strong></div>
        <form className="booking-form" onSubmit={submit}><div className="form-heading">02 — WHERE SHOULD WE REACH YOU?</div><div className="form-grid"><input required placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input required type="email" placeholder="Email address" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input required type="tel" placeholder="Phone number" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/><input required placeholder="Street address" autoComplete="street-address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/><input placeholder="Apartment, suite, unit (optional)" autoComplete="address-line2" value={form.apt} onChange={e=>setForm({...form,apt:e.target.value})}/><input required placeholder="City" autoComplete="address-level2" value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/><input required placeholder="State" autoComplete="address-level1" value={form.state} onChange={e=>setForm({...form,state:e.target.value})}/><input required placeholder="ZIP code" autoComplete="postal-code" value={form.zip} onChange={e=>setForm({...form,zip:e.target.value})}/><label className="date-label">Preferred date<input required type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label><textarea placeholder="Anything we should know? (optional)" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/></div><button className="btn-primary submit-btn" type="submit">Request my cleaning <ArrowRight size={18}/></button><p className="form-fineprint">By submitting, you agree to be contacted about your cleaning request.</p>{submitted&&<div className="success-message"><CheckCircle2/> Thanks, {form.name}! Your demo request is ready. Connect a booking backend to receive and manage real customer requests.</div>}</form>
      </div>
    </section>

    <section className="before-after"><div className="before-copy"><div className="eyebrow"><span/> THE TRANSFORMATION</div><h2>See the<br/><em>sparkle.</em></h2><p>Slide to reveal the difference a little care can make.</p><div className="slider-hint"><ArrowRight size={16}/> DRAG THE SLIDER</div></div><div className="comparison"><div className="compare-after"/><div className="compare-before" style={{clipPath:`inset(0 ${100-before}% 0 0)`}}/><div className="compare-divider" style={{left:`${before}%`}}><span>↔</span></div><span className="compare-label before-label">BEFORE</span><span className="compare-label after-label">AFTER</span><input aria-label="Before and after comparison" type="range" min="5" max="95" value={before} onChange={e=>setBefore(Number(e.target.value))}/></div></section>

    <section className="reviews" id="reviews"><div className="reviews-top"><div><div className="eyebrow dark"><span/> KIND WORDS, CLEAN SPACES</div><h2>Don't just take<br/><em>our word for it.</em></h2></div><div className="review-rating"><div className="stars">★★★★★</div><b>4.9 <small>/ 5</small></b><span>Illustrative rating display</span></div></div><div className="review-grid"><article><div className="stars">★★★★★</div><p>“Walking into a fresh, clean home after a long week is the best feeling. The little details made all the difference.”</p><div className="review-person"><span>AM</span><b>Alex M.<small>Home cleaning customer</small></b></div></article><article><div className="stars">★★★★★</div><p>“Booking was simple, communication was clear, and the place looked wonderful. Exactly the reset we needed.”</p><div className="review-person"><span>JT</span><b>Jordan T.<small>Recurring cleaning customer</small></b></div></article><article><div className="stars">★★★★★</div><p>“Our move-out clean took a lot off our plate. It felt great to hand over the keys with confidence.”</p><div className="review-person"><span>SK</span><b>Sam K.<small>Move-out cleaning customer</small></b></div></article></div></section>

    <section className="faq-section" id="faq"><div><div className="eyebrow dark"><span/> GOOD TO KNOW</div><h2>A few things<br/>you might be <em>wondering.</em></h2><p>Still have a question? We'd love to help you find your clean-slate feeling.</p><a href="mailto:hello@sparklepro.example">Talk to our team <ArrowRight size={15}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setFaq(faq===i?null:i)}><b>{q}</b><span>{faq===i?<Minus/>:<Plus/>}</span></button>{faq===i&&<p>{a}</p>}</div>)}</div></section>

    <section className="final-cta"><div className="cta-spark">✳</div><div className="eyebrow"><span/> A LITTLE MORE ROOM TO BREATHE</div><h2>Make space for<br/><em>what matters.</em></h2><p>We'll take care of the clean. You take care of living.</p><button className="btn-lime" onClick={()=>nav("booking")}>Get your free quote <ArrowRight size={17}/></button></section>

    <footer className="footer"><div className="footer-main"><div><a className="brand footer-brand" href="#"><span className="brand-mark"><Sparkles size={20}/></span><span>sparkle<span>pro.</span></span></a><p>A little more sparkle.<br/>A lot more time for life.</p></div><div><b>EXPLORE</b><button onClick={()=>nav("services")}>Our services</button><button onClick={()=>nav("difference")}>Why SparklePro</button><button onClick={()=>nav("reviews")}>Reviews</button></div><div><b>GET IN TOUCH</b><a href="mailto:hello@sparklepro.example">hello@sparklepro.example</a><a href="tel:+15550102020">(555) 010-2020</a><span>Mon–Sat · 8am–6pm</span></div><div className="footer-cta"><span>READY FOR A RESET?</span><button onClick={()=>nav("booking")}>Book a cleaning <ArrowUpRightIcon/></button></div></div><div className="footer-bottom"><span>© 2026 SparklePro Cleaning. All rights reserved.</span><span>MADE WITH CARE <Sparkles size={13}/></span></div><p className="demo-disclaimer">Demo website. Replace sample contact details, illustrative reviews and pricing with verified business information before launch.</p></footer>
    <button className="sticky-book" onClick={()=>nav("booking")}>Get a free quote <ArrowRight size={17}/></button>
  </main>;
}
function ArrowUpRightIcon(){return <ArrowRight size={16}/>;}
