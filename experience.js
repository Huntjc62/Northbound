(function(){
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const viewport=$('#dropViewport'), orbit=$('#productOrbit'), cards=$$('.orbit-card');
  let offset=0, dragging=false, startX=0, startOffset=0;
  const maxOffset=()=>Math.max(0,orbit.scrollWidth-viewport.clientWidth+20);
  function moveTo(v){offset=Math.max(-maxOffset(),Math.min(0,v));orbit.style.transform=`translate3d(${offset}px,0,0)`}
  function step(dir){moveTo(offset-(dir*240));}
  $('#dropNext')?.addEventListener('click',()=>step(1)); $('#dropPrev')?.addEventListener('click',()=>step(-1));
  viewport?.addEventListener('pointerdown',e=>{dragging=true;startX=e.clientX;startOffset=offset;viewport.classList.add('dragging');viewport.setPointerCapture(e.pointerId)});
  viewport?.addEventListener('pointermove',e=>{if(dragging)moveTo(startOffset+(e.clientX-startX))});
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>viewport?.addEventListener(ev,()=>{dragging=false;viewport.classList.remove('dragging')}));
  cards.forEach(card=>{
    card.addEventListener('pointermove',e=>{if(dragging)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.setProperty('--mx',`${x*7}deg`);card.style.setProperty('--my',`${-y*7}deg`);card.style.transform=`translateY(calc(var(--lift,0px) + ${-y*2}px)) rotate(var(--rot,0deg)) rotateX(var(--my)) rotateY(var(--mx))`});
    card.addEventListener('pointerleave',()=>{card.style.transform=''});
    card.addEventListener('click',()=>openQuick(card));
  });
  function openQuick(card){$('#quickImage').src=card.dataset.image;$('#quickImage').alt=card.dataset.product;$('#quickName').textContent=card.dataset.product;$('#quickPrice').textContent=card.dataset.price;$('#quickLook').classList.add('open');document.body.classList.add('modal-open')}
  function closeQuick(){$('#quickLook').classList.remove('open');document.body.classList.remove('modal-open')}
  $('#quickClose')?.addEventListener('click',closeQuick);$('#quickDismiss')?.addEventListener('click',closeQuick);$('.quick-look-backdrop')?.addEventListener('click',closeQuick);document.addEventListener('keydown',e=>{if(e.key==='Escape')closeQuick()});
  $$('[data-scroll-to]').forEach(b=>b.addEventListener('click',()=>document.querySelector(b.dataset.scrollTo)?.scrollIntoView({behavior:'smooth',block:'start'})));
  const signup=$('#xpNewsletter');signup?.addEventListener('submit',e=>{e.preventDefault();const email=signup.querySelector('input').value.trim();if(!email)return;localStorage.setItem('northbound_newsletter',email);signup.innerHTML='<div style="padding:16px 0;letter-spacing:.12em;font-size:10px">YOU’RE ON THE JOURNEY. WELCOME TO NORTHBOUND.</div>';});
  let ticking=false;window.addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{const y=window.scrollY;const heroImg=$('.xp-hero-image');if(heroImg)heroImg.style.backgroundPosition=`center ${50+y*.035}%`;ticking=false})},{passive:true});
})();
