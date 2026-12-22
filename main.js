// TODO antes de publicar: completa tus datos de contacto reales.
const CONTACT = { email: "", whatsapp: "" }; // whatsapp: solo dígitos, ej. "5213300000000"
// Cambiar a true solo cuando el despacho apruebe el autodiagnóstico y se quite el aviso de borrador.
const AUTODIAG_LIVE = false;
if (AUTODIAG_LIVE) {
  const c = document.getElementById("x-cta");
  c.href = "autodiagnostico.html"; c.dataset.i18n = "x_cta2"; c.textContent = "Haz el autodiagnóstico gratis";
  document.getElementById("x-soon").remove();
}

const EN = {
  skip:"Skip to content",nav1:"Method",nav2:"Services",nav3:"How we work",nav4:"Contact",
  eyebrow:"AI-assisted systemic consulting · Jalisco",
  h1:"People, rules, clients and data on one axis.",
  lead:"We assess your organization across 6 dimensions, give you a clear plan, and track progress. Initial assessment at no cost.",
  cta1:"Get your free assessment",cta2:"See the method",
  m_eye:"The SIDERAXIS Axis method",m_h:"Six dimensions, read together and over time",
  m_p:"No challenge is solved piece by piece. We review all six dimensions together at three points: background, 90 days and 12 months. Each is scored 0–100; the average is your Alignment Index.",
  d1:"Purpose",d1p:"What outcome do you want, and for whom? Goals with an owner and a date.",
  d2:"Network",d2p:"Who takes part, and which partnerships are missing?",
  d3:"Capabilities",d3p:"What does your team need to learn? Training and turnover.",
  d4:"Tools",d4p:"What technology do you use or could you use? Digitized processes.",
  d5:"Environment",d5p:"Which rules and risks affect you? Open vs. closed gaps.",
  d6:"Projects",d6p:"What's next, who does it, and when? Plan progress.",
  s_eye:"Who we serve",s_h:"Solutions within your reach",
  t1:"Local SMEs",c1h:"More clients, a better team and regulatory order",c1p:"Marketing, labor compliance and NOM-035, training, and recruitment selection consulting.",
  t2:"Call centers & BPO",c2h:"Turnover under control, psychosocial risks addressed",c2p:"Risk prevention, training programs, and support to choose and keep talent.",
  t3:"Foreign residents · Chapala / Ajijic",c3h:"Clear guidance, in your language",c3p:"We guide you through procedures and rules, and refer you to our partner law firm when you need a legal opinion.",
  legal:"SIDERAXIS guides and refers. Legal opinions are issued by our partner law firm. We do not offer job placement; we provide selection consulting.",
  p_eye:"How we work",p_h:"From assessment to data",
  p1:"Assessment",p1p:"Short version at no cost. We show where you stand in each dimension.",
  p2:"Plan",p2p:"90-day priorities with owners and dates.",
  p3:"Implementation",p3p:"Manuals, training, marketing and partner support.",
  p4:"Follow-up",p4p:"We track progress monthly with your Alignment Index.",
  ai:"We use AI to analyze documents and data. Every finding has a traceable source and is reviewed by a person. AI proposes; people decide. We do not promise guaranteed results.",
  k_h:"Start with a free assessment",k_p:"Tell us your challenge. We reply in Spanish or English.",
  tagline:"Measurable alignment.",priv:"Privacy notice",
  nav5:"Treatment centers",nav6:"FAQ",
  x_eye:"Addiction treatment centers · Jalisco",x_h:"What color is your center?",
  x_p:"A 26-question self-assessment shows you, traffic-light style, what you comply with, what is missing and what to address first: registration and permits, consent, records, personal data, staff and civil protection.",
  x_b1:"About 8 minutes",x_b2:"No patient data requested",x_b3:"Your answers are not stored",
  x_cta:"Ask for information",x_cta2:"Take the free self-assessment",x_soon:"The self-assessment will be available very soon.",
  x_note:"SIDERAXIS guides and follows up. Legal review and any filings with authorities are handled by our partner law firm.",
  f_eye:"FAQ",f_h:"What people usually ask us",
  f1q:"Does the initial assessment cost anything?",f1a:"No. The short version is free. Afterwards we quote a plan based on your organization's size and needs.",
  f2q:"Does SIDERAXIS give legal advice?",f2a:"No. We guide you and refer you. Legal opinions are issued by our partner law firm, which bills its work separately.",
  f3q:"Do you need to see my clients', patients' or employees' data?",f3a:"Not for the initial assessment. If we later review documents, we ask only for what is essential and handle it under our privacy notice.",
  f4q:"How long does it take?",f4a:"The short assessment, a few days. The work plan is designed for 90 days, with monthly follow-up.",
  f5q:"Do you guarantee I won't be sanctioned?",f5a:"No. No one can guarantee that. We tell you what you comply with, what is missing and what to address first, and we measure progress.",
  f6q:"Do you place staff?",f6a:"No. We provide selection consulting: we help you define the role, assess candidates and decide; the hiring is yours.",
  f7q:"Do you work in English?",f7a:"Yes. We work in Spanish and English, including with foreign residents in Chapala and Ajijic.",
  mail:"Email us",wa:"WhatsApp",soon:"Contact details coming soon."
};
const ES = {x_cta2:"Haz el autodiagnóstico gratis",mail:"Escríbenos",wa:"WhatsApp",soon:"Datos de contacto próximamente."};
const nodes = document.querySelectorAll("[data-i18n]");
nodes.forEach(n => ES[n.dataset.i18n] = n.textContent);

function renderContact(d){
  const box = document.getElementById("contact-links"); box.innerHTML = "";
  const add = (href,label,cls) => {const a=document.createElement("a");a.href=href;a.textContent=label;a.className="btn "+cls;a.style.margin="6px";if(href.startsWith("http")){a.target="_blank";a.rel="noopener"}box.appendChild(a);};
  if (CONTACT.email) add("mailto:"+CONTACT.email, d.mail, "btn-primary");
  if (CONTACT.whatsapp) add("https://wa.me/"+CONTACT.whatsapp, d.wa, "btn-ghost");
  if (!box.children.length){const p=document.createElement("p");p.textContent=d.soon;box.appendChild(p);}
}
function setLang(l){
  const d = l==="en"?EN:ES;
  nodes.forEach(n => { if (d[n.dataset.i18n]) n.textContent = d[n.dataset.i18n]; });
  document.documentElement.lang = l;
  const b = document.getElementById("lang");
  b.textContent = l==="en"?"ES":"EN";
  b.setAttribute("aria-label", l==="en"?"Cambiar a español":"Switch to English");
  renderContact(d);
  try{localStorage.setItem("lang",l)}catch(e){}
}
document.getElementById("lang").onclick = () => setLang(document.documentElement.lang==="en"?"es":"en");
document.getElementById("yr").textContent = new Date().getFullYear();
let saved; try{saved=localStorage.getItem("lang")}catch(e){}
setLang(saved || ((navigator.language||"es").startsWith("en") ? "en" : "es"));
