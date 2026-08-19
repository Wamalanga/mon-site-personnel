const menu=document.getElementById('menuToggle'),links=document.getElementById('navLinks');
menu.addEventListener('click',()=>links.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>
    links.classList.remove('open')));document.getElementById('year').
textContent=new Date().getFullYear();

const facebookUrl=''; const tiktokUrl='';
function setupSocial(id,url,label){const el=document.getElementById(id);if(url){el.href=url;el.target='_blank';el.rel='noopener'}else{el.addEventListener('click',e=>{e.preventDefault();alert('Ajoute ton lien '+label+' dans js/script.js.');});}}
setupSocial('facebookLink',facebookUrl,'Facebook');setupSocial('tiktokLink',tiktokUrl,'TikTok');

document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();const n=document.getElementById('name').value.trim(),em=document.getElementById('email').value.trim(),m=document.getElementById('message').value.trim(),s=document.getElementById('status');if(!n||!em||!m){s.textContent='Veuillez remplir tous les champs.';return}const subject=encodeURIComponent('Contact professionnel - Wamalanga Kazirembo Chrétien');const body=encodeURIComponent(`Bonjour Chrétien,\n\nNom : ${n}\nE-mail : ${em}\n\nMessage :\n${m}`);window.location.href=`mailto:votre-email@example.com?subject=${subject}&body=${body}`;s.textContent='Ouverture de votre application e-mail...';});