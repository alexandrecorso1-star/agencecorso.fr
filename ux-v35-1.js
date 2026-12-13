const EN=document.documentElement.lang==="en";
(() => {
 const header=document.querySelector('header');
 const headerSize=()=>document.documentElement.style.setProperty('--header-height',`${Math.ceil(header?.getBoundingClientRect().height||72)}px`);
 headerSize();if(header&&window.ResizeObserver)new ResizeObserver(headerSize).observe(header);
 document.querySelectorAll('.mega').forEach(menu=>{
  let timer; const mouse=window.matchMedia('(hover:hover) and (pointer:fine)');
  menu.querySelector('summary').addEventListener('click',e=>{if(mouse.matches&&e.detail>0){e.preventDefault();menu.open=true}});
  menu.addEventListener('pointerenter',()=>{if(mouse.matches){clearTimeout(timer);menu.open=true}});
  menu.addEventListener('pointerleave',()=>{if(mouse.matches)timer=setTimeout(()=>{if(!menu.contains(document.activeElement))menu.open=false},140)});
  menu.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}});
  menu.addEventListener('focusout',()=>setTimeout(()=>{if(!menu.contains(document.activeElement)&&!menu.matches(':hover'))menu.open=false},0));
 });
 document.addEventListener('click',e=>{document.querySelectorAll('.mega[open]').forEach(m=>{if(!m.contains(e.target))m.open=false})});
 const dialog=document.querySelector('#contact-dialog'),form=document.querySelector('#agency-contact-form');let previous;
 if(dialog){document.querySelectorAll('[data-contact]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();previous=a;dialog.showModal()}));
 dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>previous?.focus());
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const body=`Nom : ${data.get('name')}\nTéléphone : ${data.get('phone')}\nE-mail : ${data.get('email')}\n\n${data.get('message')}\n\nPage consultée : ${location.origin+location.pathname}`;const href='mailto:agence.Beaumarchais@axa.fr?subject='+encodeURIComponent('Demande de contact — Agence AXA Corso')+'&body='+encodeURIComponent(body);location.href=href;document.querySelector('#contact-status').textContent=(EN?'Your message is ready: finish sending it from your email software.':'Votre message est préparé : finalisez son envoi dans votre messagerie.')});}
 const navs=[...document.querySelectorAll('.toc,.mobile-toc nav')];
 if(navs.length){const links=navs.flatMap(n=>[...n.querySelectorAll('a[href^="#"]')]);const ids=[...new Set(links.map(l=>l.hash.slice(1)))];const targets=ids.map(id=>document.getElementById(id)).filter(Boolean);let queued=false,last='';
 const update=()=>{queued=false;const offset=(header?.getBoundingClientRect().height||72)+(innerWidth<=850?110:42);let active=targets[0];for(const t of targets){const top=t.getBoundingClientRect().top;if(top<=offset&&(!active||t.getBoundingClientRect().top>=active.getBoundingClientRect().top))active=t;}if(!active||active.id===last)return;last=active.id;links.forEach(a=>{if(a.hash==='#'+last)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});const text=links.find(a=>a.hash==='#'+last)?.textContent;const current=document.querySelector('.current-topic');if(current)current.textContent=text||(EN?'Guide contents':'Sommaire des conseils');};
 const onScroll=()=>{if(!queued){queued=true;requestAnimationFrame(update)}};window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);update();
 links.forEach(a=>a.addEventListener('click',()=>{document.querySelector('.mobile-toc')?.removeAttribute('open')}));
 }
})();
