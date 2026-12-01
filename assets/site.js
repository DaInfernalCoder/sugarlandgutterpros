
const t=document.querySelector('.nav-toggle'),n=document.querySelector('.site-nav');
t&&t.addEventListener('click',()=>{const o=t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',o);n.classList.toggle('open',o);t.firstChild.textContent=o?'Close':'Menu'});
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
