const products=[
{id:1,name:'Essential Tee',price:34.99,image:'assets/product-1.jpg',desc:'A clean everyday tee with the Northbound monogram front and No Direction But Forward graphic on the back.',colours:['Washed Black','Stone','Off White'],sizes:['XS','S','M','L','XL','XXL','3XL','4XL','5XL'],category:'tshirts'},
{id:2,name:'Oversized Tee',price:39.99,image:'assets/product-2.jpg',desc:'A relaxed dropped-shoulder silhouette with a statement topographic back graphic.',colours:['Washed Black','Stone','Olive','Off White'],sizes:['S','M','L','XL','XXL'],category:'tshirts'},
{id:3,name:'Signature Hoodie',price:69.99,image:'assets/product-3.jpg',desc:'The face of Drop 001. Heavyweight, understated and finished with the Northbound journey graphic.',colours:['Washed Black','Olive','Stone'],sizes:['S','M','L','XL','XXL'],category:'hoodies'},
{id:4,name:'Essential Sweatpant',price:59.99,image:'assets/product-4.jpg',desc:'Minimal sweatpants with the N monogram on the thigh. Built for everyday movement.',colours:['Washed Black','Olive','Stone'],sizes:['S','M','L','XL','XXL'],category:'sweatpants'},
{id:5,name:'Northbound Cap',price:29.99,image:'assets/product-5.jpg',desc:'Six-panel cotton cap with embroidered N monogram and subtle Northbound rear mark.',colours:['Black','Stone','Olive'],sizes:['One size'],category:'accessories'}
];
let cart=JSON.parse(localStorage.getItem('northboundCart')||'[]');
const money=n=>`£${n.toFixed(2)}`;
function swatch(c){return c==='Washed Black'||c==='Black'?'#10100f':c==='Stone'?'#c8bdac':c==='Olive'?'#5c6043':c==='Off White'?'#f2efe7':'#d7c8b2'}
function saveCart(){localStorage.setItem('northboundCart',JSON.stringify(cart));updateCartCount()}
function updateCartCount(){document.querySelectorAll('[data-cart-count]').forEach(e=>e.textContent=cart.reduce((a,x)=>a+x.qty,0))}
function addToCart(id,colour,size){const p=products.find(x=>x.id===id);const key=`${id}-${colour}-${size}`;const existing=cart.find(x=>x.key===key);if(existing)existing.qty++;else cart.push({key,id,name:p.name,price:p.price,image:p.image,colour,size,qty:1});saveCart();showToast(`${p.name} added to your bag.`)}
function changeQty(key,delta){const item=cart.find(x=>x.key===key);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.key!==key);saveCart();renderBasket();}
function removeItem(key){cart=cart.filter(x=>x.key!==key);saveCart();renderBasket()}
function cartSubtotal(){return cart.reduce((a,x)=>a+x.price*x.qty,0)}
function shippingCost(){const s=cartSubtotal();return s===0?0:(s>=75?0:3.99)}
function renderBasket(){const el=document.getElementById('basketItems');if(!el)return;if(!cart.length){el.innerHTML='<div class="empty"><h2>Your basket is empty.</h2><p>There is nothing here yet. Start with Drop 001.</p><a class="btn dark" href="shop.html">SHOP ALL PRODUCTS</a></div>';setText('basketSubtotal','£0.00');setText('basketShipping','£0.00');setText('basketTotal','£0.00');return}el.innerHTML=cart.map(x=>`<article class="basket-line"><img src="${x.image}" alt="${x.name}"><div><h3>${x.name}</h3><p>${x.colour} · ${x.size}</p><p>${money(x.price)}</p><div class="qty"><button onclick="changeQty('${x.key}',-1)">−</button><span>${x.qty}</span><button onclick="changeQty('${x.key}',1)">+</button></div><br><button class="remove" onclick="removeItem('${x.key}')">Remove</button></div><strong>${money(x.price*x.qty)}</strong></article>`).join('');const s=cartSubtotal(),sh=shippingCost();setText('basketSubtotal',money(s));setText('basketShipping',sh===0?'FREE':money(sh));setText('basketTotal',money(s+sh))}
function setText(id,text){const e=document.getElementById(id);if(e)e.textContent=text}
function renderProducts(targetId,filter){const grid=document.getElementById(targetId);if(!grid)return;const list=filter?products.filter(p=>p.category===filter):products;grid.innerHTML=list.map(p=>`<article class="product-card"><a href="product.html?id=${p.id}"><img class="product-image" src="${p.image}" alt="${p.name}"><div class="product-meta"><div class="product-number">0${p.id}</div><div class="product-name">${p.name.toUpperCase()}</div><div class="price">${money(p.price)}</div><div class="swatches">${p.colours.slice(0,4).map(c=>`<span class="swatch" title="${c}" style="background:${swatch(c)}"></span>`).join('')}</div></div></a></article>`).join('')}
function renderProductDetail(){
 const host=document.getElementById('productDetail');
 if(!host)return;
 const id=Number(new URLSearchParams(location.search).get('id')||1);
 const p=products.find(x=>x.id===id)||products[0];
 document.title=`${p.name} — NORTHBOUND`;
 const gallery=[
  `assets/gallery/product-${p.id}-front.jpg`,
  `assets/gallery/product-${p.id}-back.jpg`,
  `assets/gallery/product-${p.id}-detail-front.jpg`,
  `assets/gallery/product-${p.id}-detail-back.jpg`
 ];
 const related=products.filter(x=>x.id!==p.id).slice(0,4);
 host.innerHTML=`
  <div class="product-breadcrumb"><a href="index.html">HOME</a><span>›</span><a href="shop.html">SHOP</a><span>›</span><a href="${p.category}.html">${p.category.toUpperCase()}</a><span>›</span><strong>${p.name.toUpperCase()}</strong></div>
  <div class="product-layout">
   <div class="product-gallery">
    <div class="gallery-thumbs" aria-label="Product images">
     ${gallery.map((src,i)=>`<button class="gallery-thumb ${i===0?'active':''}" type="button" onclick="selectGalleryImage('${src}',this)"><img src="${src}" alt="${p.name} view ${i+1}"></button>`).join('')}
    </div>
    <div class="gallery-main-wrap">
      <button class="gallery-zoom" type="button" onclick="openImageLightbox()" aria-label="Enlarge image">⌕</button>
      <img id="galleryMain" class="gallery-main" src="${gallery[0]}" alt="${p.name}">
      <div class="gallery-counter"><span id="galleryIndex">01</span> / 04</div>
    </div>
   </div>
   <div class="detail-copy product-buy-panel">
    <div class="product-topline"><p class="eyebrow dark">DROP 001</p><span class="stock-pill">MADE TO ORDER</span></div>
    <h1>${p.name}</h1>
    <div class="detail-price-row"><div class="detail-price">${money(p.price)}</div><div class="rating">★★★★★ <span>4.9 / 5</span></div></div>
    <p class="detail-intro">${p.desc} Designed around the Northbound language of movement, purpose and understated everyday style.</p>
    <div class="product-highlights"><div><span>✦</span><strong>QUALITY FABRIC</strong><small>Selected for everyday wear</small></div><div><span>◌</span><strong>MADE TO ORDER</strong><small>Produced when you order</small></div><div><span>↻</span><strong>EASY RETURNS</strong><small>30 day UK returns</small></div></div>
    <div class="selector-block"><div class="selector-label"><strong>COLOUR</strong><span id="selectedColour">${p.colours[0]}</span></div><div class="colour-options">${p.colours.map((c,i)=>`<button type="button" class="colour-option ${i===0?'active':''}" title="${c}" aria-label="${c}" style="--swatch:${swatch(c)}" onclick="selectColour('${c}',this)"><span></span></button>`).join('')}</div></div>
    <div class="selector-block"><div class="selector-label"><strong>SIZE</strong><a href="size-guide.html">SIZE GUIDE</a></div><div class="size-options">${p.sizes.map((sz,i)=>`<button type="button" class="size-option ${i===Math.min(2,p.sizes.length-1)?'active':''}" onclick="selectSize('${sz}',this)">${sz}</button>`).join('')}</div></div>
    <div class="purchase-row"><div class="quantity-picker"><button type="button" onclick="adjustDetailQty(-1)">−</button><span id="detailQty">1</span><button type="button" onclick="adjustDetailQty(1)">+</button></div><button class="btn dark detail-add" id="detailAdd">ADD TO BASKET <span>· ${money(p.price)}</span></button><button class="wish-btn" type="button" onclick="toggleWishlist(this)" aria-label="Add to wishlist">♡</button></div>
    <div class="delivery-note"><span>🚚</span><div><strong>FREE UK SHIPPING OVER £75</strong><small>2–5 working days delivery</small></div></div>
    <div class="product-accordions">
      <details open><summary>DESCRIPTION <span>+</span></summary><div><p>${p.desc}</p><ul><li>Northbound Drop 001 design language</li><li>Comfort-led everyday silhouette</li><li>Designed for repeat wear</li><li>Made to order to reduce unnecessary stock</li></ul></div></details>
      <details><summary>SIZE & FIT <span>+</span></summary><div><p>Choose your usual size for the intended fit. For an oversized look, size up where appropriate.</p><a href="size-guide.html">VIEW FULL SIZE GUIDE →</a></div></details>
      <details><summary>SHIPPING & RETURNS <span>+</span></summary><div><p>UK delivery is free over £75. Orders below £75 have a £3.99 delivery charge. Returns are accepted within 30 days.</p><a href="shipping.html">DELIVERY DETAILS →</a></div></details>
      <details><summary>CARE GUIDE <span>+</span></summary><div><p>Wash inside out with similar colours and follow the care label on the garment. Avoid unnecessary high heat to help the print and fabric last.</p></div></details>
    </div>
   </div>
  </div>
  <section class="product-editorial-strip"><div><p class="eyebrow dark">NORTHBOUND / DROP 001</p><h2>MADE TO MOVE.</h2><p>Every piece starts with the same idea: good clothing should move with you, not get in the way.</p></div><img src="assets/northbound-homepage-visual.jpg" alt="Northbound landscape and journey imagery"></section>
  <section class="related-products"><div class="section-head"><div><p class="eyebrow dark">KEEP MOVING</p><h2>You might also like.</h2></div><a class="text-link" href="shop.html">VIEW ALL →</a></div><div class="product-grid related-grid">${related.map(x=>`<article class="product-card"><a href="product.html?id=${x.id}"><img class="product-image" src="${x.image}" alt="${x.name}"><div class="product-meta"><div class="product-number">0${x.id}</div><div class="product-name">${x.name.toUpperCase()}</div><div class="price">${money(x.price)}</div></div></a></article>`).join('')}</div></section>`;
 window.currentDetailProduct=p;
 window.detailSelectedColour=p.colours[0];
 window.detailSelectedSize=p.sizes[Math.min(2,p.sizes.length-1)];
 window.detailQty=1;
 document.getElementById('detailAdd').onclick=()=>{
   for(let i=0;i<window.detailQty;i++)addToCart(p.id,window.detailSelectedColour,window.detailSelectedSize);
 };
}
function selectGalleryImage(src,button){
 const img=document.getElementById('galleryMain'); if(!img)return;
 img.classList.add('changing');
 setTimeout(()=>{img.src=src;img.classList.remove('changing')},120);
 document.querySelectorAll('.gallery-thumb').forEach(b=>b.classList.remove('active')); button.classList.add('active');
 const thumbs=[...document.querySelectorAll('.gallery-thumb')]; setText('galleryIndex',String(thumbs.indexOf(button)+1).padStart(2,'0'));
}
function openImageLightbox(){
 const img=document.getElementById('galleryMain'); if(!img)return;
 const overlay=document.createElement('div'); overlay.className='image-lightbox'; overlay.innerHTML=`<button class="lightbox-close" aria-label="Close">×</button><img src="${img.src}" alt="${img.alt}">`;
 overlay.addEventListener('click',e=>{if(e.target===overlay||e.target.classList.contains('lightbox-close'))overlay.remove()}); document.body.appendChild(overlay);
}
function selectColour(colour,button){window.detailSelectedColour=colour;setText('selectedColour',colour);document.querySelectorAll('.colour-option').forEach(b=>b.classList.remove('active'));button.classList.add('active')}
function selectSize(size,button){window.detailSelectedSize=size;document.querySelectorAll('.size-option').forEach(b=>b.classList.remove('active'));button.classList.add('active')}
function adjustDetailQty(delta){window.detailQty=Math.max(1,(window.detailQty||1)+delta);setText('detailQty',window.detailQty)}
function toggleWishlist(button){button.classList.toggle('saved');button.textContent=button.classList.contains('saved')?'♥':'♡';showToast(button.classList.contains('saved')?'Added to your wishlist.':'Removed from your wishlist.')}
function showToast(text){const t=document.getElementById('toast');if(!t)return;t.textContent=text;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}
function setupNewsletter(){const f=document.getElementById('newsletter');if(f)f.addEventListener('submit',e=>{e.preventDefault();showToast('You’re on the Northbound list.');f.reset()})}
function setupAccount(){const login=document.getElementById('loginForm'),signup=document.getElementById('signupForm');const tabL=document.getElementById('tabLogin'),tabS=document.getElementById('tabSignup');if(!login||!signup)return;function show(mode){login.style.display=mode==='login'?'block':'none';signup.style.display=mode==='signup'?'block':'none';tabL?.classList.toggle('active',mode==='login');tabS?.classList.toggle('active',mode==='signup')}tabL?.addEventListener('click',()=>show('login'));tabS?.addEventListener('click',()=>show('signup'));login.addEventListener('submit',e=>{e.preventDefault();const email=new FormData(login).get('email');const pass=new FormData(login).get('password');const u=JSON.parse(localStorage.getItem('northboundUser')||'null');if(u&&u.email===email&&u.password===pass){localStorage.setItem('northboundLoggedIn','1');showToast('Welcome back to Northbound.');setTimeout(()=>location.href='account.html',600)}else showToast('Those details do not match a saved account.')});signup.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(signup);const user={name:fd.get('name'),email:fd.get('email'),password:fd.get('password')};localStorage.setItem('northboundUser',JSON.stringify(user));localStorage.setItem('northboundLoggedIn','1');showToast('Account created.');setTimeout(()=>location.href='account.html',600)});show('login')}
function renderAccount(){const host=document.getElementById('accountState');if(!host)return;const u=JSON.parse(localStorage.getItem('northboundUser')||'null');if(!u||localStorage.getItem('northboundLoggedIn')!=='1'){host.innerHTML='<div class="notice">You are not signed in. <a href="account.html"><u>Log in or create an account.</u></a></div>';return}host.innerHTML=`<div class="info-card"><p class="eyebrow dark">NORTHBOUND CREW</p><h2>Welcome, ${u.name}.</h2><p>Your account is ready. Orders and member features can be connected here when payments and fulfilment are added.</p><button class="btn dark" id="logoutBtn">LOG OUT</button></div>`;document.getElementById('logoutBtn').onclick=()=>{localStorage.removeItem('northboundLoggedIn');location.href='account.html'}}
function setupCheckout(){const form=document.getElementById('checkoutForm');if(!form)return;const sum=cartSubtotal(),ship=shippingCost();setText('checkoutSubtotal',money(sum));setText('checkoutShipping',ship===0?'FREE':money(ship));setText('checkoutTotal',money(sum+ship));if(!cart.length){document.getElementById('checkoutMessage').innerHTML='<div class="empty"><h2>Your basket is empty.</h2><a class="btn dark" href="shop.html">SHOP PRODUCTS</a></div>';form.style.display='none';return}form.addEventListener('submit',e=>{e.preventDefault();showToast('Payment is not connected yet. Your details have not been charged.');})}
document.addEventListener('DOMContentLoaded',()=>{updateCartCount();renderProducts('homeProducts');renderProducts('shopGrid');renderProducts('categoryGrid',document.body.dataset.category);renderProductDetail();renderBasket();setupAccount();renderAccount();setupCheckout();setupNewsletter()});

document.addEventListener('DOMContentLoaded',()=>{const c=document.getElementById('contactForm');if(c)c.addEventListener('submit',e=>{e.preventDefault();showToast('Message received. We’ll be in touch.');c.reset()})});
