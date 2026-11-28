(() => {
'use strict';
/* ===== FIRM DETAILS: replace every placeholder below ===== */
const C = {
  name: 'Roets and Co', tagline: 'Chartered Accountants',
  phone: '012 000 0000',            // TODO real phone
  whatsapp: '27120000000',          // TODO international format, no + or spaces
  email: 'info@roetsandco.co.za',   // TODO real email
  address: '1 Example Street, Pretoria, 0001', // TODO real address
  hours: 'Mon to Fri, 08:00 to 17:00',         // TODO real hours
  social: { facebook: '', instagram: '', linkedin: '' } // TODO add links; empty ones are hidden
};
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const R=n=>'R '+n.toLocaleString('en-ZA',{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/\u00a0/g,' ');
const pages=[['index','Home'],['services','Services'],['about','About'],['resources','Resources & Tools'],['contact','Contact']];
const cur=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
const tel='tel:'+C.phone.replace(/\s/g,'');
const soc=[['facebook','facebook-f'],['instagram','instagram'],['linkedin','linkedin-in']].filter(([k])=>C.social[k]).map(([k,i])=>`<a href="${C.social[k]}" target="_blank" rel="noopener noreferrer" aria-label="${k}"><i class="fa-brands fa-${i}"></i></a>`).join('');

document.body.insertAdjacentHTML('afterbegin',`
<div class="progress" id="progress"></div>
<nav class="navbar" id="nav" aria-label="Main navigation">
  <a href="index.html" class="brand">${C.name}</a>
  <div class="auth-links"><a href="${tel}" class="btn-auth">Call Us</a><a href="contact.html" class="btn-auth btn-signup">Book a Consultation</a></div>
  <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links"><span></span><span></span><span></span></button>
  <ul class="nav-links" id="nav-links" inert>${pages.map(([p,t],i)=>`<li style="--i:${i}"><a href="${p}.html"${p===cur?' class="active"':''}>${t}</a></li>`).join('')}</ul>
  <div class="menu-overlay" id="overlay"></div>
</nav>`);
document.body.insertAdjacentHTML('beforeend',`
<footer class="footer"><div class="footer-container">
  <div class="footer-col"><h4>Contact Us</h4><p><strong>Phone:</strong> <a href="${tel}">${C.phone}</a></p><p><strong>Email:</strong> <a href="mailto:${C.email}">${C.email}</a></p><p><strong>Address:</strong> ${C.address}</p><p><strong>Hours:</strong> ${C.hours}</p></div>
  <div class="footer-col"><h4>Follow Us</h4>${soc?`<div class="footer-social">${soc}</div>`:`<p>Social links coming soon.</p>`}</div>
</div><div class="footer-bottom">&copy; ${new Date().getFullYear()} ${C.name} Accounting Services. All rights reserved.</div></footer>
<button class="chat-fab" id="chat-fab" aria-label="Open chat"><i class="fas fa-comment-dots"></i></button>
<div class="chat-widget" id="chat" role="dialog" aria-label="Chat"><div class="chat-header"><h3>Chat with ${C.name}</h3><button id="chat-x" aria-label="Close chat">&times;</button></div>
<div class="chat-messages" id="msgs"></div><div class="quick" id="quick"></div>
<form class="chat-input" id="chat-form"><input id="chat-in" placeholder="Type your message..." aria-label="Message" autocomplete="off"><button aria-label="Send"><i class="fas fa-paper-plane"></i></button></form></div>`);

// Menu
const burger=$('#burger'),menu=$('#nav-links'),ov=$('#overlay');let last;
function toggle(o){burger.classList.toggle('open',o);menu.classList.toggle('open',o);ov.classList.toggle('active',o);document.body.classList.toggle('lock',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');menu.inert=!o;if(o){last=document.activeElement;setTimeout(()=>$('a',menu).focus(),350)}else if(last)burger.focus()}
burger.onclick=()=>toggle(!menu.classList.contains('open'));ov.onclick=()=>toggle(false);$$('a',menu).forEach(a=>a.addEventListener('click',()=>toggle(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);closeChat()}if(e.key==='Tab'&&menu.classList.contains('open')){const f=[burger,...$$('a',menu)];if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;$('#nav').classList.toggle('small',scrollY>40);$('#progress').style.width=(h>0?scrollY/h*100:0)+'%'},{passive:true});

// Reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});

// Fill {tokens} in page content
$$('[data-fill]').forEach(el=>el.innerHTML=el.innerHTML.replace(/\{(\w+)\}/g,(m,k)=>C[k]??m));
const map=$('#map');if(map)map.src='https://www.google.com/maps?q='+encodeURIComponent(C.address)+'&output=embed';

// Service cards
$$('.more').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.nextElementSibling.classList.toggle('open',o)});

// VAT calculator
const amt=$('#vat-amount');if(amt){let mode='add';const calc=()=>{const v=parseFloat(amt.value)||0,ex=mode==='add'?v:v/1.15,vat=ex*.15;$('#v-ex').textContent=R(ex);$('#v-vat').textContent=R(vat);$('#v-in').textContent=R(ex+vat)};amt.oninput=calc;
$$('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;$$('[data-mode]').forEach(x=>x.classList.toggle('on',x===b));calc()})}
// Checklist
if($('#list-ind')){let c='ind';const up=()=>{const it=$$('input',$('#list-'+c));it.forEach(i=>i.closest('label').classList.toggle('done',i.checked));$('#prog').textContent=it.filter(i=>i.checked).length+' of '+it.length+' ready'};
$$('[data-list]').forEach(b=>b.onclick=()=>{c=b.dataset.list;$$('[data-list]').forEach(x=>x.classList.toggle('on',x===b));$('#list-ind').hidden=c!=='ind';$('#list-biz').hidden=c!=='biz';up()});$$('.check input').forEach(i=>i.onchange=up)}

// Contact form -> opens email app
const form=$('#form');if(form){const rules={name:v=>v.trim()?'':'Please enter your name.',email:v=>/^\S+@\S+\.\S+$/.test(v)?'':'Please enter a valid email address.',msg:v=>v.trim().length>9?'':'Please write at least 10 characters.'};
const chk=id=>{const el=$('#'+id),m=rules[id](el.value),f=el.closest('.field');f.classList.toggle('bad',!!m);$('.err',f).textContent=m;return !m};
Object.keys(rules).forEach(id=>$('#'+id).onblur=()=>chk(id));
form.onsubmit=e=>{e.preventDefault();if(!Object.keys(rules).map(chk).every(Boolean)){$('.bad input,.bad textarea',form).focus();return}
const b=$('button',form);b.classList.add('loading');b.textContent='Preparing...';const body=`Name: ${$('#name').value}\nEmail: ${$('#email').value}\nPhone: ${$('#phone').value}\nTopic: ${$('#topic').value}\n\n${$('#msg').value}`;
setTimeout(()=>{location.href=`mailto:${C.email}?subject=${encodeURIComponent('Website enquiry: '+$('#topic').value)}&body=${encodeURIComponent(body)}`;b.classList.remove('loading');b.textContent='Send message';$('#ok').hidden=false;form.reset()},600)}}

// Chat
const chat=$('#chat'),fab=$('#chat-fab'),msgs=$('#msgs'),quick=$('#quick');
const say=(t,w)=>{const d=document.createElement('div');d.className='chat-message '+w;d.innerHTML=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight};
const wa=t=>`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;
const answers={'Our services':`We offer accounting and bookkeeping, tax services, and consulting. <a href="services.html">See all services</a>.`,'Book a consultation':`You can <a href="contact.html">send us a message</a> or <a href="${wa('Hi, I would like to book a consultation.')}" target="_blank" rel="noopener">WhatsApp us</a>.`,'Opening hours':`We are open ${C.hours}.`,'Talk to a person':`Call <a href="${tel}">${C.phone}</a> or <a href="${wa('Hi, I have a question.')}" target="_blank" rel="noopener">chat on WhatsApp</a>.`};
function reply(q){setTimeout(()=>say(answers[q]||`Thanks. For a personal answer, <a href="${wa(q)}" target="_blank" rel="noopener">send this on WhatsApp</a> or <a href="contact.html">use our contact form</a>.`,'bot'),500)}
function openChat(){chat.classList.add('open');fab.classList.add('hide');if(!msgs.children.length){say(`Welcome to ${C.name}! How can we help today?`,'bot');Object.keys(answers).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>{say(k,'user');reply(k)};quick.appendChild(b)})}setTimeout(()=>$('#chat-in').focus(),300)}
function closeChat(){chat.classList.remove('open');fab.classList.remove('hide')}
fab.onclick=openChat;$('#chat-x').onclick=closeChat;
$('#chat-form').onsubmit=e=>{e.preventDefault();const i=$('#chat-in'),v=i.value.trim();if(!v)return;say(v.replace(/</g,'&lt;'),'user');i.value='';reply(v)};
})();
