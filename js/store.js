(()=>{
  const host=document.querySelector('#shop-products-grid');
  const lookbook=document.querySelector('#gallery-track');
  if(!host||!window.supabase||!window.VAPOR_SUPABASE_URL||window.VAPOR_SUPABASE_URL.includes('YOUR_')){
    if(host)host.innerHTML='<p class="shop-empty">The live catalog will appear here once the store connection is configured.</p>';
    return;
  }
  const sb=window.supabase.createClient(window.VAPOR_SUPABASE_URL,window.VAPOR_SUPABASE_ANON_KEY);
  const money=n=>'₱'+Number(n||0).toLocaleString('en-PH');
  let products=[],activeFilter='All';
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const imageOf=p=>p.product_images?.find(x=>x.is_main)?.url||p.product_images?.[0]?.url||'pictures/vaporspot.jpg';
  const groupFor=p=>{
    const c=(p.category||'').toLowerCase();
    if(c==='slippers'||c.includes('shoe')||c.includes('footwear'))return 'Footwear';
    if(c==='accessories'||c==='caps')return 'Accessories';
    if(['t-shirts','hoodies','pants','denim jorts','shorts','caps'].includes(c))return c==='caps'?'Accessories':'Clothing';
    return 'Other';
  };
  const matches=(p,f)=>f==='All'||(f==='Clothing'&&['T-Shirts','Hoodies','Pants','Denim Jorts','Shorts'].includes(p.category))||(f==='Streetwear'&&['Caps','T-Shirts','Hoodies','Pants','Denim Jorts','Shorts'].includes(p.category))||(f==='Footwear'&&groupFor(p)==='Footwear')||(f==='Accessories'&&groupFor(p)==='Accessories');
  function renderCatalog(){
    const list=products.filter(p=>matches(p,activeFilter));
    host.innerHTML=list.length?list.map(p=>`<button class="shop-product-card" type="button" data-product-id="${esc(p.id)}"><span class="shop-product-image"><img src="${esc(imageOf(p))}" alt="${esc(p.name)}" loading="lazy"><i>QUICK VIEW ↗</i></span><span class="shop-product-meta"><small>${esc(p.category)}</small><strong>${esc(p.name)}</strong><b>${money(p.price)}</b><small class="shop-stock-count">${(p.product_variants||[]).length?`${(p.product_variants||[]).reduce((n,v)=>n+Number(v.stock||0),0)} available`:'Stock not set'}</small></span></button>`).join(''):'<p class="shop-empty">No available products in this category right now.</p>';
  }
  function renderLookbook(){
    if(!lookbook)return;
    const newest=products.slice(0,8);
    if(!newest.length){lookbook.innerHTML='<p class="shop-empty">New lookbook images will appear here when products are published.</p>';return;}
    lookbook.innerHTML=newest.map((p,i)=>`<button class="gallery-item lookbook-product" type="button" data-product-id="${esc(p.id)}"><img src="${esc(imageOf(p))}" alt="${esc(p.name)}" loading="lazy"><span>${String(i+1).padStart(2,'0')} / ${esc(p.name).toUpperCase()}</span></button>`).join('');
    const total=document.querySelector('#gallery-total');if(total)total.textContent=String(newest.length).padStart(2,'0');
    const current=document.querySelector('#gallery-current');if(current)current.textContent='01';
  }
  function openProduct(id){
    const p=products.find(x=>x.id===id);if(!p)return;
    const modal=document.querySelector('#product-quickview'),content=document.querySelector('#quickview-content');
    const variants=p.product_variants||[];
    const stock=variants.reduce((n,v)=>n+Number(v.stock||0),0);
    content.innerHTML=`<div class="quickview-layout"><div class="quickview-photo"><img src="${esc(imageOf(p))}" alt="${esc(p.name)}"></div><div class="quickview-info"><small>${esc(p.category)}</small><h2>${esc(p.name)}</h2><strong class="quickview-price">${money(p.price)}</strong><p>${esc(p.description||'')}</p>${variants.length?`<div class="quickview-variants"><b>Available options</b><div>${variants.map(v=>`<span>${esc(v.label)}${v.design?' · '+esc(v.design):''} <i>${Number(v.stock)} in stock</i></span>`).join('')}</div></div>`:''}<p class="quickview-stock">${variants.length?(stock>0?`${stock} available in total`:'Currently out of stock'):'Stock quantity not set'}</p><a class="button button-primary ${variants.length&&stock<=0?'is-disabled':''}" ${variants.length&&stock<=0?'aria-disabled="true"':'href="order.html?product='+encodeURIComponent(p.id)+'"'}>Order this item <span>↗</span></a></div></div>`;
    modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('quickview-open');
  }
  function closeProduct(){const modal=document.querySelector('#product-quickview');modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('quickview-open');}
  document.querySelector('#shop-filter')?.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll('.shop-filter-btn').forEach(x=>x.classList.toggle('active',x===b));renderCatalog();});
  document.querySelector('.category-grid')?.addEventListener('click',e=>{const card=e.target.closest('[data-category]');if(!card)return;activeFilter=card.dataset.category;document.querySelectorAll('.shop-filter-btn').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeFilter));renderCatalog();});
  document.addEventListener('click',e=>{const card=e.target.closest('[data-product-id]');if(card){openProduct(card.dataset.productId);return;}if(e.target.closest('[data-close-quickview]'))closeProduct();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeProduct();});
  async function load(){
    const {data,error}=await sb.from('products').select('*,product_images(*),product_variants(*)').eq('status','published').eq('available',true).order('created_at',{ascending:false});
    if(error){console.error('Vapor Spot catalog:',error);host.innerHTML='<p class="shop-empty">Unable to load products. Please try again later.</p>';return;}
    products=data||[];renderCatalog();renderLookbook();
  }
  load();
  sb.channel('vapor-public-catalog').on('postgres_changes',{event:'*',schema:'public',table:'products'},load).on('postgres_changes',{event:'*',schema:'public',table:'product_images'},load).on('postgres_changes',{event:'*',schema:'public',table:'product_variants'},load).subscribe();
  window.VAPOR_STORE_CLIENT=sb;
})();
