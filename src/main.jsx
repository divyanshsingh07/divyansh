import React, { useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  ['BandForge', 'Education platform · MataLabs', 'An IELTS preparation platform bringing practice, assessment, and student workflows together.', 'https://www.bandforge.study/'],
  ['Dr. Sulochana', 'Website & SEO · MataLabs', 'A professional website built with the team, with a focus on content and discoverability.', 'https://www.drsulochana.online/'],
  ['MataLabs', 'Company website · MataLabs', 'The company’s digital home, connecting its work, services, and presence on the web.', 'https://www.matalabs.io/'],
  ['Chitralai', 'Freelance · Digital product', 'A photo and video sharing experience for event photographers and their audiences.', 'https://chitralai.in/'],
  ['OMGVA Foundation', 'Freelance · Website', 'A digital space for a spiritual community, its teachings, activities, and ways to connect.', 'https://www.omgva.in/'],
  ['Yuva Prerna Foundation', 'Freelance · Website', 'A bilingual presence for an NGO working across education, healthcare, and social welfare.', 'https://www.ypfngo.in/'],
];
const otherProjects = ['Vakeel360', 'Constituency Explorer', 'MataLabs Hiring', 'Counting', 'MED landing page', 'SDOT landing page', 'Panchayat Voter List Indexing & Family Tree'];
const medicalCopy = {
  en: { label: 'Current focus', title: <>Better websites<br/>for medical stores<span className="accent">.</span></>, summary: 'I’m developing practical websites for pharmacies: clear store information for customers and simple tools for staff to keep medicine availability up to date.', features: ['Mobile friendly updates', 'Searchable medicine catalogue', 'Excel imports', 'QR access'], button: 'Explore the approach', modalLabel: 'Current focus / In development', modalTitle: 'A clearer digital home for every pharmacy.', modalLead: 'The goal is a website customers can trust and a workflow store teams can actually maintain.', items: [['01 · Public website', 'Store profile, contact details, pharmacist information, and a searchable medicine catalogue.'], ['02 · Easy updates', 'A mobile friendly dashboard to manage stock, with bulk Excel import and barcode assisted entry planned.'], ['03 · Different needs', 'One flexible foundation for independent medical stores and hospital pharmacies, with the right fields for each.']], note: 'This is an active product direction. Features and release details will be refined through demos and feedback.', cta: 'Discuss a medical website', close: 'Close medical websites details' },
  hi: { label: 'अभी हमारा फोकस', title: <>मेडिकल स्टोर के लिए<br/>बेहतर वेबसाइट<span className="accent">.</span></>, summary: 'मैं मेडिकल स्टोर के लिए ऐसी वेबसाइट विकसित कर रहा हूँ जहाँ ग्राहकों को दुकान और दवाइयों की जानकारी साफ़ मिले, और स्टाफ़ मोबाइल से उपलब्धता आसानी से अपडेट कर सके।', features: ['मोबाइल से अपडेट', 'दवाइयों की खोज', 'Excel से सूची जोड़ें', 'QR कोड से पहुँच'], button: 'हमारा तरीका देखें', modalLabel: 'अभी हमारा फोकस / विकास जारी है', modalTitle: 'हर मेडिकल स्टोर के लिए एक उपयोगी डिजिटल पहचान।', modalLead: 'लक्ष्य है ऐसी वेबसाइट बनाना जिस पर ग्राहक भरोसा कर सकें और जिसे दुकान की टीम आसानी से चला सके।', items: [['01 · सार्वजनिक वेबसाइट', 'दुकान और संपर्क की जानकारी, फार्मासिस्ट का विवरण और खोजी जा सकने वाली दवाइयों की सूची।'], ['02 · आसान अपडेट', 'मोबाइल से स्टॉक अपडेट करने का डैशबोर्ड। Excel से कई दवाइयाँ एक साथ जोड़ने और बारकोड से एंट्री की सुविधा योजना में है।'], ['03 · अलग ज़रूरतें', 'स्वतंत्र मेडिकल स्टोर और अस्पताल की फार्मेसी, दोनों के लिए एक लचीला आधार और उनके अनुसार अलग जानकारी।']], note: 'यह उत्पाद अभी विकास के चरण में है। डेमो और सुझावों के आधार पर सुविधाएँ और रिलीज़ की जानकारी तय होगी।', cta: 'मेडिकल वेबसाइट पर बात करें', close: 'मेडिकल वेबसाइट विवरण बंद करें' },
};

function App() {
  const page = useRef(null);
  const medicalDialog = useRef(null);
  const medicalTrigger = useRef(null);
  const [medicalLanguage, setMedicalLanguage] = useState('en');
  const medical = medicalCopy[medicalLanguage];
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .from('.topbar', { y: -18, opacity: 0, duration: .55 })
          .from('.hero-label', { y: 16, opacity: 0, duration: .45 }, '-=.2')
          .from('.hero-title .word', { yPercent: 110, stagger: .08, duration: .8 }, '-=.1')
          .from('.hero-description, .hero-meta, .hero-cta', { y: 22, opacity: 0, stagger: .08, duration: .5 }, '-=.42');
        gsap.utils.toArray('.motion-in').forEach((item) => {
          gsap.fromTo(item, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: item, start: 'top 92%', once: true } });
        });
      }, page);
      return () => context.revert();
    });
    return () => mm.revert();
  }, []);

  return <div ref={page}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="topbar"><a className="wordmark" href="#top" aria-label="Divyansh Singh, back to top">Divyansh<span>.</span></a><nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav><a className="topbar-cta" href="mailto:divyanshsingharsh@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a></header>
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title"><div className="hero-content"><p className="hero-label"><span className="hero-status"/> Software Engineer</p><h1 className="hero-title" id="hero-title"><span><span className="word">Building</span></span><span><span className="word">what <em>matters.</em></span></span></h1><div className="hero-lower"><p className="hero-description">I’m Divyansh Singh. I build digital products and websites across full stack development, product delivery, and deployment.</p><a className="hero-cta" href="#work">Explore my work <span aria-hidden="true">↘</span></a></div></div><div className="hero-meta"><span>Selected work / 2026</span><span>Scroll to explore ↓</span></div></section>
      <section className="work section" id="work" aria-labelledby="work-title"><div className="section-top motion-in"><h2 id="work-title">Selected work<span className="accent">.</span></h2><p>Products and websites built with teams and independent clients.</p></div><div className="project-list">{projects.map(([name, kind, copy, url], index) => <a className="project motion-in" key={name} href={url} target="_blank" rel="noreferrer" aria-label={`Visit ${name}, opens in a new tab`}><span className="project-id">{String(index + 1).padStart(2, '0')}</span><div className="project-main"><p className="project-kind">{kind}</p><h3>{name}</h3><p className="project-copy">{copy}</p></div><span className="project-arrow" aria-hidden="true">↗</span></a>)}</div></section>
      <section className="about section" id="about" aria-labelledby="about-title"><div className="about-grid"><div className="motion-in"><h2 id="about-title">A little<br/>about me<span className="accent">.</span></h2></div><div className="about-copy motion-in"><p className="about-lead">I enjoy taking ideas from an early sketch to a working product people can actually use.</p><p>At MataLabs, I worked with the team across education products, public websites, data tools, SEO, and deployment. I also design websites and build software for independent clients. I’m available for remote projects in Hyderabad, Ayodhya, the US, and beyond.</p><div className="role"><div><strong>Product Development Associate</strong><span>MataLabs</span></div><span>May – Nov 2026</span></div><div className="role"><div><strong>Freelance developer</strong><span>Independent client projects</span></div></div><div className="role"><div><strong>Computer Science & Engineering</strong><span>VIT-AP University</span></div><span>2022 – 2026</span></div><a className="inline-link" href="https://www.linkedin.com/in/divyansharsh" target="_blank" rel="noreferrer">View LinkedIn <span aria-hidden="true">↗</span></a></div></div><div className="about-photos motion-in" aria-label="Photos of Divyansh Singh"><img src="/images/about-standing.webp" alt="Divyansh standing outdoors in a maroon shirt" width="720" height="1280" loading="lazy" decoding="async"/><img className="about-photos-featured" src="/images/about-graduation.webp" alt="Divyansh in his graduation gown and cap" width="1200" height="1600" loading="lazy" decoding="async"/><img src="/images/about-garden.webp" alt="Divyansh standing in a garden on graduation day" width="720" height="1280" loading="lazy" decoding="async"/></div></section>
      <section className="more section" aria-labelledby="more-title"><div className="more-grid motion-in"><h2 id="more-title">More in the mix<span className="accent">.</span></h2><div><p>Other projects from my time at MataLabs and beyond. Public details will be added as the portfolio develops.</p><ul>{otherProjects.map(name => <li key={name}>{name}</li>)}</ul></div></div></section>
      <section className="medical section" id="medical" aria-labelledby="medical-title" lang={medicalLanguage}><div className="medical-grid motion-in"><div><div className="medical-top"><p className="medical-label">{medical.label}</p><div className="language-switch" role="group" aria-label="Medical section language"><button type="button" aria-pressed={medicalLanguage === 'en'} onClick={() => setMedicalLanguage('en')}>English</button><button type="button" aria-pressed={medicalLanguage === 'hi'} onClick={() => setMedicalLanguage('hi')}>हिन्दी</button></div></div><h2 id="medical-title">{medical.title}</h2></div><div className="medical-detail"><p>{medical.summary}</p><div className="medical-features">{medical.features.map(feature => <span key={feature}>{feature}</span>)}</div><button className="medical-button" ref={medicalTrigger} type="button" onClick={() => medicalDialog.current?.showModal()}>{medical.button} <span aria-hidden="true">↗</span></button></div></div></section>
      <section className="contact section" id="contact" aria-labelledby="contact-title"><div className="motion-in"><p className="contact-small">Have a project in mind?</p><h2 id="contact-title">Let’s build<br/>something good<span className="accent">.</span></h2><a className="contact-link" href="mailto:divyanshsingharsh@gmail.com?subject=Let%27s%20work%20together">divyanshsingharsh@gmail.com <span aria-hidden="true">↗</span></a></div></section>
    </main>
    <dialog className="medical-dialog" ref={medicalDialog} aria-labelledby="medical-dialog-title" lang={medicalLanguage} onClose={() => medicalTrigger.current?.focus()} onClick={(event) => { if (event.target === medicalDialog.current) medicalDialog.current.close(); }}><div className="medical-dialog-content"><div className="medical-dialog-top"><span>{medical.modalLabel}</span><button type="button" aria-label={medical.close} onClick={() => medicalDialog.current?.close()}>×</button></div><h2 id="medical-dialog-title">{medical.modalTitle}</h2><p className="medical-dialog-lead">{medical.modalLead}</p><div className="medical-dialog-list">{medical.items.map(([heading, body]) => <div key={heading}><strong>{heading}</strong><p>{body}</p></div>)}</div><p className="medical-dialog-note">{medical.note}</p><a className="medical-dialog-cta" href="mailto:divyanshsingharsh@gmail.com?subject=Medical%20website%20enquiry">{medical.cta} <span aria-hidden="true">↗</span></a></div></dialog>
    <footer><span>© {new Date().getFullYear()} Divyansh Singh (Arsh)</span><div><a href="https://www.linkedin.com/in/divyansharsh" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/divyanshsingh07" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.instagram.com/arshthakur07/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="#top">Back to top ↑</a></div></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
