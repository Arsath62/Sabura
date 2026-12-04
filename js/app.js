/* Asya Bakes — storefront + admin (localStorage demo backend) */
const DB_KEY='asya_bakes_db_v1', CART_KEY='asya_bakes_cart_v1';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>'₹'+Number(n).toLocaleString('en-IN');
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const localDate=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

const SEED={
 settings:{whatsapp:'918489279959',addr:'Sabura Yasmin, 1/I Bharathiar puram, Chokkampatti, Melur, Madurai 624615',user:'Sabura',pass:'SaburaBK@24'},
 products:[
  {id:'waffle-tub',name:'Triple Chocolate Crispy Waffle Tub',cat:'waffles',price:99,unit:'piece',stock:true,badge:'Triple chocolate',img:'assets/waffle-tub.jpg',desc:'Crispy waffles with dark, milk and white chocolate.',notes:'Please ask Asya about ingredients and allergens.'},
 ],
 orders:[], expenses:[],
 reviews:[],
 planner:{week:'',done:{}}
};
const PLANNER=[
 {day:'Monday',title:'Motivation Monday',idea:'Poster-style painting: “Start your week sweet!” with a brownie photo + 3D pop animation of sprinkles.',caption:'Monday blues? A warm brownie fixes everything 🍫✨ Fresh batch ready for pickup in Melur! #AsyaBakes #Melur',time:'9 AM'},
 {day:'Tuesday',title:'Treat Tuesday',idea:'Feature the chocolate brownie tubs from the menu.',caption:'Treat yourself today! 🍫 Preorder a brownie tub for pickup in Melur. DM to order! #TreatTuesday',time:'11 AM'},
 {day:'Wednesday',title:'Wow Wednesday',idea:'Styled product feature: ragi brownie close-up with “Nutty & Fudgy” text overlay.',caption:'Wow your midweek with our Ragi Brownie 🤎 A chocolatey treat! Order on WhatsApp 👇',time:'12 PM'},
 {day:'Thursday',title:'Throwback Thursday',idea:'Behind-the-scenes photo of Asya baking + “Made with love in Melur” painting frame.',caption:'Throwback to our first bake! 💛 Thank you Melur for all the love. Fresh treats daily — pickup only.',time:'4 PM'},
 {day:'Friday',title:'Fresh Bake Friday',idea:'Poster: “Fresh from the oven today!” with steam animation over brownies.',caption:'It\'s Friday — fresh brownies just out of the oven! 🔥🍫 Weekend pickup slots filling fast!',time:'10 AM'},
 {day:'Saturday',title:'Sweet Saturday',idea:'Feature Asya’s cookie and brownie selection.',caption:'Saturday treats! 🍪 Ask Asya about cookies and brownies for Melur pickup.',time:'11 AM'},
 {day:'Sunday',title:'Self-Care Sunday',idea:'Cozy flat-lay: brownie + tea. “You deserve this” poster style.',caption:'Slow Sunday, sweet treats ☕💛 You deserve a brownie today. Pickup in Melur till 7 PM!',time:'5 PM'}
];

function loadDB(){try{return JSON.parse(localStorage.getItem(DB_KEY))||structuredClone(SEED)}catch{return structuredClone(SEED)}}
function saveDB(){localStorage.setItem(DB_KEY,JSON.stringify(db))}
let db=loadDB();
// Apply requested demo credentials once; later password changes remain intact.
if(!db.adminCredentialsUpdated){db.settings.user='Sabura';db.settings.pass='SaburaBK@24';db.adminCredentialsUpdated=true;saveDB()}
if(db.settings.addr==='Melur town centre — exact address shared on WhatsApp confirmation'){db.settings.addr=SEED.settings.addr;saveDB()}
if(db.settings.whatsapp==='919876543210'){db.settings.whatsapp='918489279959';saveDB()}
// Add this new menu item once for existing browsers, without replacing their edits.
if(!db.waffleTubAdded){if(!db.products.some(p=>p.id==='waffle-tub')) db.products.push(structuredClone(SEED.products.find(p=>p.id==='waffle-tub')));db.waffleTubAdded=true;saveDB()}
// Remove retired bag products and their cart entries from existing browsers.
const isRetiredBag=p=>['p7','p8'].includes(p.id)||String(p.cat||'').trim().toLowerCase()==='bags';
const bagIds=new Set(db.products.filter(isRetiredBag).map(p=>p.id));
db.products=db.products.filter(p=>!isRetiredBag(p));
// Remove only the original example expense, retaining owner-entered records.
db.expenses=db.expenses.filter(e=>!(e.id==='e1'&&e.label==='Chocolate & butter (starter)'&&e.amount===1500));
// Previous demo testimonials were invented; retain reviews added by the owner.
db.reviews=db.reviews.filter(r=>!['r1','r2','r3','r4'].includes(r.id));
const posterProducts=[
 {id:'tub-dark-200',name:'Dark Brownie Tub (200g)',price:150,img:'assets/updated-dark.jpg'},
 {id:'tub-milk-200',name:'Milk Brownie Tub (200g)',price:150,img:'assets/updated-milk.jpg'},
 {id:'tub-white-200',name:'White Brownie Tub (200g)',price:150,img:'assets/updated-white.jpg'},
 {id:'nutella-brownie-150',name:'Nutella Brownie Tub (150g)',price:180,img:'assets/updated-nutella.jpg'},
 {id:'pistachio-tub-150',name:'Pistachio Brownie Tub (150g)',price:190,img:'assets/updated-pistachio.jpg'},
 {id:'crunchy-triple-200',name:'Crunchy Triple Chocolate Brownie (Dark Tub, 200g)',price:180,img:'assets/updated-crunchy.jpg'},
 {id:'triple-tub-200',name:'Triple Chocolate Brownie Tub (200g)',price:180,img:'assets/updated-triple.jpg'},
 {id:'nutella-brownie-350',name:'Nutella Brownie Tub (350g)',price:399,img:'assets/nutella-poster.jpg'},
 {id:'karuppu-kavuni-200',name:'Karuppu Kavuni Brownie (200g)',price:250,img:'assets/kavuni-brownie.jpg'},
 {id:'ragi-triple-200',name:'Triple Chocolate Ragi Brownie (200g)',price:250,img:'assets/ragi-brownie.jpg'},
 {id:'nutella-cookie-100',name:'Nutella Cookie Tub (100g)',price:120,img:'assets/menu-poster.jpg'},
 {id:'nutella-cookie-150',name:'Nutella Cookie Tub (150g)',price:180,img:'assets/menu-poster.jpg'},
 {id:'triple-brownie-piece',name:'Triple Chocolate Brownie (single piece)',price:80,img:'assets/updated-single.jpg'},
 {id:'white-blondie-200',name:'White Chocolate Blondie (200g)',price:210,img:'assets/menu-poster.jpg'},
 {id:'kunafa-tub-150',name:'Kunafa Brownie Tub (150g)',price:200,img:'assets/menu-poster.jpg'},
 {id:'biscoff-tub-150',name:'Biscoff Brownie Tub (150g)',price:190,img:'assets/updated-biscoff.jpg'}
];
if(!db.realMenuV2){
 db.products=db.products.filter(p=>!['p1','p2','p3','p4','p5','p6'].includes(p.id));
 posterProducts.forEach(p=>{const existing=db.products.find(item=>item.id===p.id);
   if(existing){if(['assets/chocolate-tubs.jpg','assets/menu-poster.jpg'].includes(existing.img)) existing.img=p.img;}
   else db.products.push({...p,cat:'brownies',unit:'piece',stock:true,badge:'Preorder',desc:'Preorder for pickup in Melur.',notes:'Please ask Asya about ingredients and allergens.'});
 });
 db.realMenuV2=true;
}
// Apply the updated menu once. Subsequent changes made in Admin stay intact.
if(!db.novemberMenuUpdated){
 const ids=['tub-dark-200','tub-milk-200','tub-white-200','nutella-brownie-150','biscoff-tub-150','triple-brownie-piece','pistachio-tub-150','crunchy-triple-200','triple-tub-200'];
 ids.forEach(id=>{const latest=posterProducts.find(p=>p.id===id);const item=db.products.find(p=>p.id===id);
   if(item) Object.assign(item,{name:latest.name,price:latest.price,img:latest.img,unit:'piece'});
   else if(['pistachio-tub-150','crunchy-triple-200','triple-tub-200'].includes(id)) db.products.push({...latest,cat:'brownies',unit:'piece',stock:true,badge:'Preorder',desc:'Preorder for pickup in Melur.',notes:'Please ask Asya about ingredients and allergens.'});
 });
 db.novemberMenuUpdated=true;
}
// Update the current price list once, preserving stock and later admin edits.
if(!db.priceList2026Updated){
 db.products=db.products.filter(p=>!['nutella-cookie-100','nutella-cookie-150'].includes(p.id));
 const current=[
  {id:'tub-dark-200',name:'Dark Brownie Tub (200g)',price:150,img:'assets/updated-dark.jpg',cat:'brownies'},
  {id:'tub-milk-200',name:'Milk Brownie Tub (200g)',price:150,img:'assets/updated-milk.jpg',cat:'brownies'},
  {id:'tub-white-200',name:'White Brownie Tub (200g)',price:150,img:'assets/updated-white.jpg',cat:'brownies'},
  {id:'nutella-brownie-150',name:'Nutella Brownie Tub (150g)',price:180,img:'assets/updated-nutella.jpg',cat:'brownies'},
  {id:'pistachio-tub-150',name:'Pistachio Brownie Tub (150g)',price:190,img:'assets/updated-pistachio.jpg',cat:'brownies'},
  {id:'biscoff-tub-150',name:'Biscoff Brownie Tub (150g)',price:190,img:'assets/updated-biscoff.jpg',cat:'brownies'},
  {id:'crunchy-triple-200',name:'Triple Crunchy Brownie Tub (200g)',price:180,img:'assets/updated-crunchy.jpg',cat:'brownies'},
  {id:'triple-brownie-burger',name:'Triple Brownie Burger',price:180,img:'assets/bakes-menu.jpg',cat:'brownies'},
  {id:'hot-chocolate-brownie',name:'Hot Chocolate Brownie',price:120,img:'assets/puddle-poster.jpg',cat:'brownies'},
  {id:'cloud-brownie',name:'Cloud Brownie',price:199,img:'assets/bakes-menu.jpg',cat:'brownies'},
  {id:'milk-couverture-cookie-tin',name:'Milk Coverture Cookie Tin',price:250,img:'assets/cookie-tins.jpg',cat:'cookies'},
  {id:'nutella-cookie-tub',name:'Nutella Cookie Tub',price:199,img:'assets/menu-poster.jpg',cat:'cookies'}
 ];
 current.forEach(p=>{const existing=db.products.find(item=>item.id===p.id);
  if(existing) Object.assign(existing,{name:p.name,price:p.price,unit:'piece',cat:p.cat});
  else db.products.push({...p,unit:'piece',stock:true,badge:'Preorder',desc:'Preorder for pickup in Melur.',notes:'Please ask Asya about ingredients and allergens.'});
 });
 db.priceList2026Updated=true;
}
saveDB();
let cart=JSON.parse(localStorage.getItem(CART_KEY)||'[]').filter(c=>!bagIds.has(c.pid)&&prodExists(c.pid));
function prodExists(id){return db.products.some(p=>p.id===id)}
localStorage.setItem(CART_KEY,JSON.stringify(cart));
let activeCat='all', searchQ='', occasion='';
let currentProduct=null, selGrams=200, selQty=1, storyIdx=0, storyTimer=null, isAdmin=false;

const saveCart=()=>localStorage.setItem(CART_KEY,JSON.stringify(cart));
const prod=id=>db.products.find(p=>p.id===id);
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2400)}
function openModal(id){$('#'+id).classList.remove('hidden')}
function closeModal(id){$('#'+id).classList.add('hidden')}
document.addEventListener('click',e=>{const c=e.target.closest('[data-close]');if(c)closeModal(c.dataset.close)});
function fileToDataURL(file){return new Promise(res=>{const r=new FileReader();r.onload=()=>res(r.result);r.readAsDataURL(file)})}

/* ---------- STOREFRONT ---------- */
function priceFor(p,grams,qty){ return p.unit==='100g' ? Math.round(p.price*(grams/100))*qty : p.price*qty; }
function renderShop(){
  const wrap=$('#carousels'); wrap.innerHTML='';
  const cats=[['brownies','🍫 Brownies'],['cupcakes','🧁 Cupcakes'],['cookies','🍪 Cookies'],['waffles','🧇 Waffles']];
  let any=false;
  cats.forEach(([cat,label])=>{
    if(activeCat!=='all'&&activeCat!==cat) return;
    const list=db.products.filter(p=>p.cat===cat&&p.name.toLowerCase().includes(searchQ.toLowerCase()));
    if(!list.length) return; any=true;
    const sec=document.createElement('div'); sec.className='carousel-wrap';
    sec.innerHTML=`<h3>${label}</h3><button class="arrow l" aria-label="Scroll left">‹</button><div class="carousel"></div><button class="arrow r" aria-label="Scroll right">›</button>`;
    const car=sec.querySelector('.carousel');
    list.forEach(p=>{
      const b=document.createElement('button'); b.className='card';
      b.innerHTML=`<img src="${escapeHTML(p.img)}" alt="${escapeHTML(p.name)}" loading="lazy">
        <div class="card-body"><span class="badge ${p.stock?'':'out'}">${p.stock?'📋 Preorder — Pickup in Melur':'⏸️ Out of stock'}</span>
        <h4>${escapeHTML(p.name)}</h4><p class="price">${money(p.price)} <small>${p.unit==='100g'?'/ 100g':'/ piece'}</small></p>
        <p class="note">${escapeHTML(p.badge||'')} • ${escapeHTML(p.notes||'')}</p></div>`;
      b.onclick=()=>openProduct(p.id); car.appendChild(b);
    });
    sec.querySelector('.arrow.l').onclick=()=>car.scrollBy({left:-260,behavior:'smooth'});
    sec.querySelector('.arrow.r').onclick=()=>car.scrollBy({left:260,behavior:'smooth'});
    wrap.appendChild(sec);
  });
  $('#noResults').classList.toggle('hidden',any);
}
function openProduct(id){
  currentProduct=prod(id); selGrams=200; selQty=1;
  const p=currentProduct;
  $('#pmImg').src=p.img; $('#pmName').textContent=p.name;
  $('#pmBadge').textContent=p.stock?'📋 Preorder — Pickup in Melur':'⏸️ Out of stock';
  $('#pmBadge').className='badge '+(p.stock?'':'out');
  $('#pmPrice').textContent=money(p.price)+(p.unit==='100g'?' / 100g':' / piece');
  $('#pmDesc').textContent=p.desc||'';
  $('#pmNotes').textContent='📝 '+(p.notes||'Made fresh to order.');
  $('#pmNote').value='';
  $('#pmGramWrap').style.display=p.unit==='100g'?'block':'none';
  const gr=$('#pmGrams'); gr.innerHTML='';
  [100,200,250,500].forEach(g=>{const b=document.createElement('button');b.textContent=g+'g';b.className=g===200?'active':'';b.onclick=()=>{selGrams=g;$('#pmRange').value=g;$$('#pmGrams button').forEach(x=>x.classList.remove('active'));b.classList.add('active');updatePm()};gr.appendChild(b)});
  $('#pmRange').oninput=e=>{selGrams=+e.target.value;$$('#pmGrams button').forEach(x=>x.classList.toggle('active',+x.textContent.replace('g','')===selGrams));updatePm()};
  updatePm(); openModal('productModal');
}
function updatePm(){
  const p=currentProduct; if(!p) return;
  $('#pmQty').textContent=selQty;
  $('#pmGramLabel').textContent=selGrams+'g';
  $('#pmUnitPrice').textContent=money(p.price)+' per 100g';
  $('#pmTotal').textContent=money(priceFor(p,selGrams,selQty));
}
$('#pmMinus').onclick=()=>{selQty=Math.max(1,selQty-1);updatePm()};
$('#pmPlus').onclick=()=>{selQty=Math.min(50,selQty+1);updatePm()};
$('#pmAdd').onclick=()=>{
  if(!currentProduct.stock){toast('Sorry, this is out of stock right now ⏸️');return}
  const note=$('#pmNote').value.trim();
  const key=currentProduct.id+'_'+selGrams+'_'+note;
  const ex=cart.find(c=>c.key===key);
  if(ex) ex.qty+=selQty;
  else cart.push({key,pid:currentProduct.id,grams:currentProduct.unit==='100g'?selGrams:0,qty:selQty,note});
  saveCart(); renderCart(); closeModal('productModal'); toast('Added to cart 🛒');
};
function renderCart(){
  $('#cartCount').textContent=cart.reduce((a,c)=>a+c.qty,0);
  const box=$('#cartItems'); box.innerHTML='';
  if(!cart.length){box.innerHTML='<p>Your cart is empty. Add something sweet! 🍰</p>';$('#cartTotal').textContent='₹0';return}
  let total=0;
  cart.forEach(c=>{
    const p=prod(c.pid); if(!p) return;
    const price=priceFor(p,c.grams,c.qty); total+=price;
    const d=document.createElement('div'); d.className='cart-item';
    d.innerHTML=`<img src="${escapeHTML(p.img)}"><div class="grow"><b>${escapeHTML(p.name)}</b><br>${p.unit==='100g'?c.grams+'g × '+c.qty:'× '+c.qty}${c.note?'<br>📝 '+escapeHTML(c.note):''}<br><b>${money(price)}</b></div><button>Remove</button>`;
    d.querySelector('button').onclick=()=>{cart=cart.filter(x=>x.key!==c.key);saveCart();renderCart()};
    box.appendChild(d);
  });
  $('#cartTotal').textContent=money(total);
}
$('#cartBtn').onclick=()=>{renderCart();$('#cartDrawer').classList.remove('hidden')};
$('#checkoutBtn').onclick=()=>{
  if(!cart.length){toast('Your cart is empty 🛒');return}
  if(cart.some(c=>!prod(c.pid)||!prod(c.pid).stock)){toast('Please remove unavailable items from your cart.');return}
  $('#cartDrawer').classList.add('hidden');
  $('#checkoutForm').classList.remove('hidden'); $('#orderDone').classList.add('hidden');
  const d=new Date(); d.setDate(d.getDate()+1);
  $('#coDate').min=localDate(new Date()); $('#coDate').value=localDate(d);
  renderSummary($('#coSummary')); openModal('checkoutModal');
};
function renderSummary(el){
  let total=0; let html='';
  cart.forEach(c=>{const p=prod(c.pid);if(!p)return;const pr=priceFor(p,c.grams,c.qty);total+=pr;
    html+=`<div><span>${escapeHTML(p.name)} ${p.unit==='100g'?'('+c.grams+'g)':''} × ${c.qty}</span><span>${money(pr)}</span></div>`});
  html+=`<div><b>Total</b><b>${money(total)}</b></div><div><span>🛍️ Pickup in Melur — no delivery</span><span></span></div>`;
  el.innerHTML=html;
}
$('#checkoutForm').onsubmit=e=>{
  e.preventDefault();
  const name=$('#coName').value.trim(), phone=$('#coPhone').value.trim(),
        date=$('#coDate').value, time=$('#coTime').value, notes=$('#coNotes').value.trim();
  if(!cart.length||cart.some(c=>!prod(c.pid)||!prod(c.pid).stock)){toast('Please check your cart; an item is unavailable.');return}
  if(date<localDate(new Date())){toast('Please choose today or a future date.');return}
  const items=cart.map(c=>{const p=prod(c.pid);return{name:p.name,grams:c.grams,qty:c.qty,price:priceFor(p,c.grams,c.qty),note:c.note}});
  const total=items.reduce((a,i)=>a+i.price,0);
  const order={id:uid(),name,phone,date,time,notes:occasion?`Occasion: ${occasion}. ${notes}`:notes,items,total,status:'New',createdAt:new Date().toISOString()};
  const lines=items.map(i=>`• ${i.name}${i.grams?' ('+i.grams+'g)':''} x${i.qty} — ${money(i.price)}${i.note?' [Note: '+i.note+']':''}`).join('\n');
  const msg=`Hi Asya Bakes! 🧁 New pickup order:\n\nName: ${name}\nPhone: ${phone}\nPickup: ${date} at ${time} (Melur — pickup only, no delivery)\n\nItems:\n${lines}\n\nTotal: ${money(total)}\nNotes: ${order.notes||'—'}\n\nOrder ID: ${order.id}`;
  const wa=`https://wa.me/${db.settings.whatsapp}?text=${encodeURIComponent(msg)}`;
  $('#doneSummary').innerHTML=`<div><span>Order ID</span><b>${order.id}</b></div><div><span>Pickup</span><b>${escapeHTML(date)} • ${escapeHTML(time)}</b></div><div><b>Total</b><b>${money(total)}</b></div><div><span>🛍️ Pickup in Melur — no delivery</span></div>`;
  $('#doneWhats').href=wa;
  $('#checkoutForm').classList.add('hidden'); $('#orderDone').classList.remove('hidden');
};
$('#startNewOrder').onclick=()=>{cart=[];saveCart();renderCart();closeModal('checkoutModal');toast('Cart cleared')};
$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeCat=b.dataset.cat;renderShop()});
$('#searchBtn').onclick=()=>$('#searchRow').classList.toggle('hidden');
$('#searchInput').oninput=e=>{searchQ=e.target.value;renderShop()};
$('#occasionRow').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#occasionRow button').forEach(x=>x.classList.remove('active'));b.classList.add('active');occasion=b.dataset.occ;toast(`Occasion noted: ${occasion} 🎉`)});
$('#topWhats').href=`https://wa.me/${db.settings.whatsapp}?text=${encodeURIComponent('Hi Asya Bakes! 🧁 I want to place a pickup order in Melur.')}`;

/* ---------- STORIES ---------- */
const storyItems=()=>[
 {name:'New menu',text:'Asya’s updated brownie tub menu.',img:'assets/updated-menu.jpg'},
 {name:'Waffle tub',text:'Triple Chocolate Crispy Waffle Tub — ₹99.',img:'assets/waffle-tub.jpg'},
 {name:'Nutella',text:'Nutella brownie tub.',img:'assets/nutella-poster.jpg'},
 {name:'Hot chocolate',text:'Hot Chocolate Puddle Brownie Tub.',img:'assets/puddle-poster.jpg'},
 {name:'Our menu',text:'A look at Asya’s homemade bakes.',img:'assets/bakes-menu.jpg'},
 {name:'Millet bakes',text:'Millet cookies and brownies.',img:'assets/millet-menu.jpg'},
 ...db.reviews];
function renderStories(){
  const box=$('#stories'); box.innerHTML='';
  storyItems().forEach((r,i)=>{
    const b=document.createElement('button'); b.className='story-bubble';
    b.innerHTML=`<span class="ring"><img src="${escapeHTML(r.img||'assets/bakes-menu.jpg')}" alt="${escapeHTML(r.name)}"></span><span>${escapeHTML(r.name)}</span>`;
    b.onclick=()=>openStory(i); box.appendChild(b);
  });
}
function openStory(i){
  storyIdx=i; $('#storyViewer').classList.remove('hidden');
  const prog=$('#svProgress'); prog.innerHTML=storyItems().map(()=>'<i><b></b></i>').join('');
  showStory();
}
function showStory(){
  const r=storyItems()[storyIdx]; if(!r){closeStory();return}
  $('#svImg').src=r.img||'assets/bakes-menu.jpg';
  $('#svText').innerHTML=`<b>${escapeHTML(r.name)}</b> 💬<br>${escapeHTML(r.text)}`;
  $$('#svProgress i b').forEach((b,j)=>{b.style.width=j<storyIdx?'100%':'0';b.style.transition='none'});
  const bar=$$('#svProgress i b')[storyIdx];
  clearTimeout(storyTimer);
  requestAnimationFrame(()=>{bar.style.transition='width 4s linear';bar.style.width='100%'});
  storyTimer=setTimeout(()=>{storyIdx++;showStory()},4000);
}
function closeStory(){clearTimeout(storyTimer);$('#storyViewer').classList.add('hidden')}
$('#svClose').onclick=closeStory;
$('#svNext').onclick=()=>{storyIdx++;showStory()};
$('#svPrev').onclick=()=>{storyIdx=Math.max(0,storyIdx-1);showStory()};
$('#storyViewer').addEventListener('click',e=>{if(e.target.id==='storyViewer')closeStory()});

/* ---------- ADMIN ---------- */
$('#adminLink').onclick=()=>{ if(isAdmin){showAdmin()} else openModal('loginModal') };
$('#loginForm').onsubmit=e=>{e.preventDefault();
  if($('#loginUser').value.trim()===db.settings.user && $('#loginPass').value===db.settings.pass){isAdmin=true;$('#loginForm').reset();closeModal('loginModal');showAdmin();toast('Welcome back! 👩‍🍳')}
  else toast('Incorrect user ID or password 🔒');
};
function showAdmin(){$('#adminPanel').classList.remove('hidden');$('#adminPanel').scrollIntoView({behavior:'smooth'});renderAdmin()}
$('#adminExit').onclick=()=>{isAdmin=false;$('#adminPanel').classList.add('hidden');window.scrollTo({top:0,behavior:'smooth'})};
function selectAdminTab(tab){
 const button=$(`#adminTabs button[data-tab="${tab}"]`);if(!button)return;
 $$('#adminTabs button').forEach(x=>x.classList.toggle('active',x===button));
 $$('.admin-page').forEach(p=>p.classList.add('hidden'));$('#tab-'+tab).classList.remove('hidden');
 renderAdmin();button.scrollIntoView({block:'nearest',inline:'nearest'});
}
$('#adminTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)selectAdminTab(b.dataset.tab)});
$('#tab-home').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;selectAdminTab(b.dataset.go);
 if(b.dataset.manual)$('#manualOrderDetails').open=true;
 if(b.dataset.add)$('#tab-products .add-product').open=true;
 $('#tab-'+b.dataset.go).scrollIntoView({behavior:'smooth',block:'start'});
});
function renderDashboard(){
 const today=new Date();$('#adminToday').textContent=today.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
 const localDate=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
 const stats=[['Today’s pickups',db.orders.filter(o=>o.date===localDate&&o.status!=='Completed').length,'orders on this phone'],['To prepare',db.orders.filter(o=>['New','Preparing'].includes(o.status)).length,'new or preparing'],['Ready for pickup',db.orders.filter(o=>o.status==='Ready for Pickup').length,'ready to collect'],['Menu available',db.products.filter(p=>p.stock).length,'items on this phone']];
 const box=$('#adminSummary');box.innerHTML='';stats.forEach(([label,value,note])=>{const card=document.createElement('div');card.className='admin-stat';const l=document.createElement('span');l.textContent=label;const v=document.createElement('strong');v.textContent=value;const n=document.createElement('small');n.textContent=note;card.append(l,v,n);box.appendChild(card)});
}
function renderAdmin(){
  renderDashboard();renderOrders(); renderAdminProducts(); renderAdminReviews(); renderPlanner(); renderFinance();
  $('#setWhats').value=db.settings.whatsapp; $('#setAddr').value=db.settings.addr;
  if(!$('#plannerWeek').value) $('#plannerWeek').value=new Date().toISOString().slice(0,10);
}
function renderOrders(){
 const f=$('#orderFilter').value;const list=db.orders.filter(o=>f==='all'||o.status===f);
 $('#orderCount').textContent=list.length+' order(s)';const box=$('#ordersList');box.innerHTML='';
 if(!list.length){const empty=document.createElement('p');empty.className='admin-local-note';empty.textContent='No orders in this view. WhatsApp orders need to be added manually on this phone.';box.appendChild(empty);return}
 list.forEach(o=>{
  const d=document.createElement('div');d.className='order-card mobile-order';
  const heading=document.createElement('div');heading.className='order-title';const name=document.createElement('b');name.textContent=o.name;const status=document.createElement('span');status.className='order-status';status.textContent=o.status;heading.append(name,status);d.appendChild(heading);
  const pickup=document.createElement('p');pickup.textContent=`Pickup: ${o.date} · ${o.time}`;d.appendChild(pickup);
  const details=document.createElement('div');details.className='order-items';(o.items||[]).forEach(i=>{const line=document.createElement('div');line.textContent=`${i.name}${i.grams?' ('+i.grams+'g)':''} × ${i.qty} — ${money(i.price)}`;details.appendChild(line)});d.appendChild(details);
  const total=document.createElement('strong');total.textContent='Total: '+money(o.total);d.appendChild(total);
  if(o.notes){const notes=document.createElement('p');notes.textContent='Note: '+o.notes;d.appendChild(notes)}
  const label=document.createElement('label');label.textContent='Order status';const select=document.createElement('select');['New','Preparing','Ready for Pickup','Completed'].forEach(value=>{const option=document.createElement('option');option.value=value;option.textContent=value;option.selected=value===o.status;select.appendChild(option)});label.appendChild(select);d.appendChild(label);
  select.onchange=()=>{o.status=select.value;saveDB();renderOrders();renderFinance();renderDashboard();toast('Status updated ✓')};
  const actions=document.createElement('div');actions.className='order-actions';
  const digits=String(o.phone||'').replace(/\D/g,'');if(digits.length>=10&&digits.length<=15){const a=document.createElement('a');a.className='btn btn-ghost';a.href='tel:+'+(digits.length===10?'91':'')+digits;a.textContent='☎ Call customer';actions.appendChild(a)}
  const del=document.createElement('button');del.className='link-btn';del.textContent='Delete order';del.onclick=()=>{if(!confirm('Delete this order from this phone?'))return;db.orders=db.orders.filter(x=>x.id!==o.id);saveDB();renderOrders();renderFinance();renderDashboard()};actions.appendChild(del);d.appendChild(actions);box.appendChild(d);
 });
}
$('#orderFilter').onchange=renderOrders;
$('#manualOrderForm').onsubmit=e=>{e.preventDefault();const total=Number($('#manualTotal').value);const name=$('#manualName').value.trim(),phone=$('#manualPhone').value.trim(),item=$('#manualItems').value.trim();
 if(!name||!phone||!item||!Number.isFinite(total)||total<0){toast('Please check the order details');return}
 const order={id:uid(),name,phone,date:$('#manualDate').value,time:$('#manualTime').value,notes:$('#manualNotes').value.trim(),items:[{name:item,grams:0,qty:1,price:total,note:''}],total,status:'New',createdAt:new Date().toISOString()};
 db.orders.unshift(order);try{saveDB()}catch{db.orders.shift();toast('Could not save. Browser storage may be full.');return}
 e.target.reset();$('#manualOrderDetails').open=false;$('#orderFilter').value='all';renderOrders();renderDashboard();renderFinance();toast('Order saved on this phone ✓');
};
// Resize uploaded images to keep the browser-only demo within storage limits.
async function preparePhoto(file){
 if(!file || !file.type.startsWith('image/')) throw new Error('Please choose an image file.');
 const url=URL.createObjectURL(file);
 try{
  const img=new Image(); img.src=url; await img.decode();
  const scale=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
  const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
  canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
  return canvas.toDataURL('image/jpeg',.84);
 } finally {URL.revokeObjectURL(url)}
}
function renderAdminProducts(){
 const box=$('#adminProducts');box.innerHTML='';
 const query=$('#adminProductSearch').value.trim().toLowerCase();
 const list=db.products.filter(p=>p.name.toLowerCase().includes(query));
 $('#menuStats').textContent=`${db.products.length} items  •  ${db.products.filter(p=>p.stock).length} available  •  ${db.products.filter(p=>!p.stock).length} paused`;
 if(!list.length){box.textContent='No items found. Try another search.';return}
 list.forEach(p=>{
  const d=document.createElement('div');d.className='product-row';
  const image=document.createElement('img');image.src=p.img;image.alt=p.name;d.appendChild(image);
  const info=document.createElement('div');info.className='product-info';
  const name=document.createElement('b');name.textContent=p.name;info.appendChild(name);
  const details=document.createElement('small');details.textContent=`${p.cat} · ${p.unit==='100g'?'per 100g':'per item'}`;info.appendChild(details);d.appendChild(info);
  const actions=document.createElement('div');actions.className='product-actions';
  const rateLabel=document.createElement('label');rateLabel.className='rate-label';rateLabel.textContent='Price ₹';
  const rate=document.createElement('input');rate.type='number';rate.min='1';rate.step='1';rate.value=p.price;rate.setAttribute('aria-label','Price for '+p.name);rateLabel.appendChild(rate);actions.appendChild(rateLabel);
  rate.onchange=()=>{const value=Number(rate.value);if(!Number.isFinite(value)||value<=0){rate.value=p.price;toast('Enter a valid price');return}const old=p.price;p.price=value;try{saveDB();renderShop();toast('Price updated')}catch{p.price=old;rate.value=old;toast('Could not save. Browser storage may be full.')}};
  const upload=document.createElement('label');upload.className='photo-button';upload.textContent='📷 Change photo';
  const file=document.createElement('input');file.type='file';file.accept='image/*';file.setAttribute('aria-label','Change photo for '+p.name);upload.appendChild(file);actions.appendChild(upload);
  file.onchange=async()=>{if(!file.files.length)return;const old=p.img;try{p.img=await preparePhoto(file.files[0]);saveDB();renderAdminProducts();renderShop();toast('Photo updated ✓')}catch(e){p.img=old;file.value='';toast(e.name==='QuotaExceededError'?'Storage full. Remove some photos and try again.':'Could not save photo. Try another image.')}};
  const stock=document.createElement('button');stock.className='stock-btn '+(p.stock?'in':'out');stock.textContent=p.stock?'Available':'Paused';stock.onclick=()=>{p.stock=!p.stock;try{saveDB();renderAdminProducts();renderShop()}catch{p.stock=!p.stock;toast('Could not save. Browser storage may be full.')}};actions.appendChild(stock);
  const remove=document.createElement('button');remove.className='link-btn';remove.textContent='Delete';remove.onclick=()=>{if(!confirm('Remove '+p.name+' from the menu?'))return;db.products=db.products.filter(x=>x.id!==p.id);saveDB();renderAdminProducts();renderShop()};actions.appendChild(remove);
  d.appendChild(actions);box.appendChild(d);
 });
}
$('#adminProductSearch').oninput=renderAdminProducts;
$('#shareMenu').onclick=async()=>{
 const status=$('#shareMenuStatus');
 // Only product fields are exported: never include orders, settings or finances.
 const products=db.products.map(({id,name,cat,price,unit,stock,badge,img,desc,notes})=>({id,name,cat,price,unit,stock,badge,img,desc,notes}));
 const blob=new Blob([JSON.stringify({format:'asya-bakes-menu',version:1,products},null,2)],{type:'application/json'});
 const file=new File([blob],'asya-bakes-menu.json',{type:'application/json'});
 if(navigator.canShare&&navigator.share&&navigator.canShare({files:[file]})){
  try{await navigator.share({title:'Asya Bakes menu',text:'My updated menu and photos',files:[file]});status.textContent='Share completed. Send the file to your brother so he can upload it in chat.';return}catch(error){if(error.name==='AbortError'){status.textContent='Sharing cancelled. Tap again to share your menu.';return}}
 }
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='asya-bakes-menu.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 status.textContent='Menu file downloaded. Find asya-bakes-menu.json in Files or Downloads and send it to your brother.';
};
$('#addProductForm').onsubmit=async e=>{e.preventDefault();
 const file=$('#npImg').files[0];let img='assets/bakes-menu.jpg';
 try{if(file)img=await preparePhoto(file);
 const item={id:uid(),name:$('#npName').value.trim(),cat:$('#npCat').value,price:+$('#npPrice').value,unit:$('#npUnit').value,stock:true,badge:'New',img,desc:$('#npDesc').value,notes:$('#npNotes').value};
 if(!item.name)return;
 db.products.push(item);try{saveDB()}catch(err){db.products.pop();throw err}
 e.target.reset();renderAdminProducts();renderShop();toast('Item added! 🍰');
 }catch(err){toast(err.name==='QuotaExceededError'?'Storage full. Remove some photos and try again.':'Could not save item. Try another image.')}
};
function renderAdminReviews(){
  const box=$('#adminReviews'); box.innerHTML='';
  db.reviews.forEach(r=>{
    const d=document.createElement('div'); d.className='review-row';
    d.innerHTML=`<b>${escapeHTML(r.name)}</b>: “${escapeHTML(r.text)}” <button class="link-btn">🗑️ Delete</button>`;
    d.querySelector('button').onclick=()=>{db.reviews=db.reviews.filter(x=>x.id!==r.id);saveDB();renderAdminReviews();renderStories()};
    box.appendChild(d);
  });
}
$('#addReviewForm').onsubmit=async e=>{e.preventDefault();
  const file=$('#nrImg').files[0];
  db.reviews.push({id:uid(),name:$('#nrName').value,text:$('#nrText').value,img:file?await fileToDataURL(file):'assets/bakes-menu.jpg'});
  saveDB(); e.target.reset(); renderAdminReviews(); renderStories(); toast('Review added to Stories 💬');
};
function renderPlanner(){
  const box=$('#planner'); box.innerHTML='';
  PLANNER.forEach((d,i)=>{
    const key=$('#plannerWeek').value+'_'+i;
    const c=document.createElement('div'); c.className='day-card';
    c.innerHTML=`<h4>Day ${i+1} • ${d.day} — ${d.title}</h4>
      <p>🎨 <b>Visual:</b> ${d.idea}</p><p>✍️ <b>Caption:</b> ${d.caption}</p>
      <p>🕙 Best time: <b>${d.time}</b> • Size: 9:16 Story/Status</p>
      <button class="btn btn-ghost">📋 Copy caption</button>
      <label class="done"><input type="checkbox" ${db.planner.done[key]?'checked':''}> Posted ✓</label>`;
    c.querySelector('button').onclick=()=>{navigator.clipboard?.writeText(d.caption);toast('Caption copied! 📋')};
    c.querySelector('input').onchange=e=>{db.planner.done[key]=e.target.checked;saveDB()};
    box.appendChild(c);
  });
}
$('#plannerWeek').onchange=renderPlanner;
function financeData(){
  const revenue=db.orders.filter(o=>o.status==='Completed').reduce((a,o)=>a+o.total,0);
  const expenses=db.expenses.reduce((a,e)=>a+ +e.amount,0);
  const profit=revenue-expenses, margin=revenue?Math.round(profit/revenue*100):0;
  return{revenue,expenses,profit,margin};
}
function renderFinance(){
  const f=financeData();
  $('#financeCards').innerHTML=`
    <div class="fc">💰 Revenue (completed)<b>${money(f.revenue)}</b></div>
    <div class="fc">🧾 Expenses<b>${money(f.expenses)}</b></div>
    <div class="fc">📈 Profit<b>${money(f.profit)}</b></div>
    <div class="fc">🎯 Margin<b>${f.margin}%</b></div>`;
  const ex=$('#expensesList'); ex.innerHTML='';
  db.expenses.forEach(e=>{
    const d=document.createElement('div'); d.className='expense-row';
    d.innerHTML=`${escapeHTML(e.date)} • ${escapeHTML(e.label)} — <b>${money(e.amount)}</b> <button class="link-btn">🗑️</button>`;
    d.querySelector('button').onclick=()=>{db.expenses=db.expenses.filter(x=>x.id!==e.id);saveDB();renderFinance()};
    ex.appendChild(d);
  });
  const months={};
  db.orders.filter(o=>o.status==='Completed').forEach(o=>{const m=o.date.slice(0,7);months[m]=(months[m]||0)+o.total});
  const keys=Object.keys(months).sort();
  $('#monthlyTable').innerHTML=keys.length?`<table><tr><th>Month</th><th>Revenue</th></tr>${keys.map(k=>`<tr><td>${escapeHTML(k)}</td><td>${money(months[k])}</td></tr>`).join('')}</table>`:'<p>No completed sales yet.</p>';
}
$('#addExpenseForm').onsubmit=e=>{e.preventDefault();
  db.expenses.push({id:uid(),label:$('#exLabel').value,amount:+$('#exAmount').value,date:$('#exDate').value});
  saveDB(); e.target.reset(); renderFinance(); toast('Expense added 🧾');
};
$('#pdfBtn').onclick=()=>{
  const f=financeData();
  const area=document.createElement('div'); area.id='printArea';
  area.innerHTML=`<h1>Asya Bakes — Profit &amp; Loss Report (Private)</h1><p>Generated ${new Date().toLocaleString()}</p>
    <p>Revenue: ${money(f.revenue)} | Expenses: ${money(f.expenses)} | Profit: ${money(f.profit)} | Margin: ${f.margin}%</p>
    <h3>Completed orders</h3>${db.orders.filter(o=>o.status==='Completed').map(o=>`<p>${escapeHTML(o.date)} • ${escapeHTML(o.name)} • ${money(o.total)}</p>`).join('')||'<p>None yet</p>'}
    <h3>Expenses</h3>${db.expenses.map(e=>`<p>${escapeHTML(e.date)} • ${escapeHTML(e.label)} • ${money(e.amount)}</p>`).join('')||'<p>None</p>'}`;
  document.body.appendChild(area); window.print(); setTimeout(()=>area.remove(),500);
};
$('#csvBtn').onclick=()=>{
  const rows=[['Date','Customer','Total','Status'],...db.orders.map(o=>[o.date,o.name,o.total,o.status])];
  const csv=rows.map(r=>r.map(value=>{let v=String(value??'');if(/^[\s]*[=+@-]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'}).join(',')).join('\r\n');
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download='asya-bakes-report.csv'; a.click();
};
$('#settingsForm').onsubmit=e=>{e.preventDefault();
  db.settings.whatsapp=$('#setWhats').value.trim()||db.settings.whatsapp;
  db.settings.addr=$('#setAddr').value.trim()||db.settings.addr;
  if($('#setPass').value) db.settings.pass=$('#setPass').value;
  saveDB(); updateEnquiryLinks(); $('#topWhats').href=`https://wa.me/${db.settings.whatsapp}`; updatePickupAddress();
  toast('Settings saved 💾');
};
$('#resetBtn').onclick=()=>{if(confirm('Reset ALL data to demo?')){localStorage.removeItem(DB_KEY);localStorage.removeItem(CART_KEY);location.reload()}};

function updatePickupAddress(){
 $('#pickupAddr').textContent=db.settings.addr;
 $('#mapsLink').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(db.settings.addr);
}
function updateEnquiryLinks(){
 $$('.enquiry-card').forEach(a=>{const name=a.querySelector('h4').textContent;a.href=`https://wa.me/${db.settings.whatsapp}?text=${encodeURIComponent('Hi Asya! Please tell me the current price and availability of '+name+' for pickup in Melur.')}`});
}
/* init */
updateEnquiryLinks();
updatePickupAddress();
renderShop(); renderCart(); renderStories();

// Subtle dimensional response for pointer devices; touch scrolling stays untouched.
if(window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches){
 document.addEventListener('pointermove',event=>{
  const card=event.target.closest('.carousel .card');if(!card)return;
  const rect=card.getBoundingClientRect();
  const x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;
  card.style.transform=`perspective(850px) rotateX(${-y*5}deg) rotateY(${x*6}deg) translateY(-4px)`;
 });
 document.addEventListener('pointerout',event=>{
  const card=event.target.closest('.carousel .card');if(card&&!card.contains(event.relatedTarget))card.style.transform='';
 });
}
