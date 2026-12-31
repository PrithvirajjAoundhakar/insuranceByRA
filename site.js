// EDIT DAD'S DETAILS HERE. Every page updates.
const DAD = {name:"Rajanikant Aoundhakar", brand:"Aoundhakar", phone:"+91-7204213551", licence:"[AGN1011196]", address:"[No. 24, 1st Floor, Ashok Nagar, Nipani, Karnataka – 591237]", branch:"[ United India Insurance Company (UIIC) Nipani branch code- 240102 and Branch Number-083382 20310]", years:"10+"};

const pages = [['index','Home'],['insurance','Insurance'],['vehicle','Vehicle'],['business','Godown & Shop'],['health','Health & Accident'],['claims','Claims'],['faq','FAQ'],['about','About'],['contact','Contact']];
const here = location.pathname.split('/').pop().replace('.html','') || 'index';
document.body.insertAdjacentHTML('afterbegin', `<nav><a class="logo" href="index.html">${DAD.brand}</a><button id="menu" aria-expanded="false">Menu</button><ul id="links">${pages.map(([f,t]) => `<li><a href="${f}.html" class="${f===here?'on':''}">${t}</a></li>`).join('')}</ul></nav>`);
document.body.insertAdjacentHTML('beforeend', `<footer><p>${DAD.name} · Agency licence no. ${DAD.licence}<br>${DAD.address}</p><p>This is an individual agent’s website. Insurance is the subject matter of solicitation. Please read the policy wording before buying.</p><p><a href="disclaimer.html" style="text-decoration:underline;text-underline-offset:3px">Website Disclaimer and Term of Use</a></p></footer>`);

document.querySelectorAll('[data-d]').forEach(el => el.textContent = DAD[el.dataset.d]);
const ok = /^91\d{10}$/.test(DAD.phone);
document.querySelectorAll('[data-call]').forEach(a => { if (ok) a.href = 'tel:+' + DAD.phone; });

const menu = document.getElementById('menu'), links = document.getElementById('links');
menu.onclick = () => menu.setAttribute('aria-expanded', links.classList.toggle('open'));
const nav = document.querySelector('nav');
const solid = () => nav.classList.toggle('solid', scrollY > 30);
addEventListener('scroll', solid, {passive:true}); solid();

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.1});
  document.querySelectorAll('section h2, .tile, .photo, form').forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 90 + 'ms'; io.observe(el); el.addEventListener('transitionend', () => el.style.transitionDelay = '0ms', {once:true}); });
}

const form = document.getElementById('form');
if (form) form.onsubmit = e => {
  e.preventDefault();
  if (!ok) { document.getElementById('note').textContent = 'Phone number not added yet.'; return; }
  const d = new FormData(form);
  location.href = `https://wa.me/${DAD.phone}?text=` + encodeURIComponent(`Hello, I am ${d.get('name')} from ${d.get('city')}. I need ${d.get('type')} insurance. ${d.get('more')}`);
};
