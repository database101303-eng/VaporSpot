(async () => {
  const $ = (s) => document.querySelector(s);
  const category = $('#item-category');
  const size = $('#item-size');
  const sizeHelp = $('#size-help');
  const form = $('#order-form');
  const result = $('#order-result');
  const summary = $('#order-summary');
  const itemName = $('#item-name');
  const productGrid = $('#product-grid');
  const productCount = $('#product-count');
  const selectedLabel = $('#selected-product');
  const preview = $('#selected-preview');
  const filterWrap = $('#picker-filters');
  const orderList = $('#order-list');
  const orderItemsEl = $('#order-items');
  const orderCount = $('#order-count');
  const STORE_KEY = 'vaporspot-customer';

  const sizeOptions = {
    Shirt: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    Jorts: ['S', 'M', 'L', 'XL'],
    Slippers: ['37', '38', '39', '40', '41', '42', '43', '44', '45'],
    Caps: ['S', 'M', 'L', 'XL']
  };
  const prices = { Shirt: 350, Caps: 350, Slippers: 350, Jorts: 499 };
  const peso = (n) => '₱' + n.toLocaleString('en-PH');
  const preference = $('#order-preference');
  const deliveryBox = $('#delivery-fields');
  const deliveryInputs = ['#del-street', '#del-barangay', '#del-city', '#del-province'].map($);
  const sizeNotes = {
    Shirt: 'Shirt sizes: XS–XXL.',
    Jorts: 'Jorts sizes: S–XL.',
    Slippers: 'Slipper sizes: 37–45.',
    Caps: 'Cap sizes: S–XL.'
  };

  // Designs from pictures/. Each has a real name and the product type(s) it shows.
  // Store-interior photos and the logo are not listed as products.
  let catalog = [
  {
    "file": "796573118_122295305804059466_6172057606202110165_n.jpg",
    "name": "Essentials Rack — Tees",
    "cats": [
      "Shirt"
    ]
  },
  {
    "file": "808786586_122295601862059466_1199629009112395280_n.jpg",
    "name": "Slides Collection — Orange & Red",
    "cats": [
      "Slippers"
    ]
  },
  {
    "file": "808802583_122294228480059466_4096014988469545309_n.jpg",
    "name": "Vintage Tee & NY Cap",
    "cats": [
      "Shirt",
      "Caps"
    ]
  },
  {
    "file": "812195735_122294617538059466_9043446027857128391_n.jpg",
    "name": "Vintage Wash Tees",
    "cats": [
      "Shirt"
    ]
  },
  {
    "file": "813901328_122294616620059466_522475741462079061_n.jpg",
    "name": "Essentials Tees — Black & Brown",
    "cats": [
      "Shirt"
    ]
  },
  {
    "file": "814575152_122294614832059466_5207917474777859004_n.jpg",
    "name": "Jersey Style — Anime & Dodgers",
    "cats": [
      "Shirt"
    ]
  },
  {
    "file": "814740737_122294614148059466_6879308955113678338_n.jpg",
    "name": "Jordan & Orange Comfort Slides",
    "cats": [
      "Slippers"
    ]
  },
  {
    "file": "855503828_122299945268059466_5019091587249821579_n.jpg",
    "name": "Caps — Yankees, Dodgers & Mets",
    "cats": [
      "Caps"
    ]
  },
  {
    "file": "857501022_122299945226059466_4596856400766855485_n.jpg",
    "name": "Caps — Pirates & Dodgers JP",
    "cats": [
      "Caps"
    ]
  },
  {
    "file": "859057993_122299945280059466_1488875803279169899_n.jpg",
    "name": "Caps — Tigers, Supreme & Raiders",
    "cats": [
      "Caps"
    ]
  },
  {
    "file": "859107126_122299945322059466_3527688122760926771_n.jpg",
    "name": "Caps — Yankees & Bass Pro",
    "cats": [
      "Caps"
    ]
  },
  {
    "file": "859136881_122299945256059466_370538210187518941_n.jpg",
    "name": "Camo Caps — Sox & Pirates",
    "cats": [
      "Caps"
    ]
  },
  {
    "file": "859393516_122299945238059466_4075822569249195820_n.jpg",
    "name": "Caps — Dodgers & Angels",
    "cats": [
      "Caps"
    ]
  },
  {
    "file": "859475449_122299945292059466_8662911097288624940_n.jpg",
    "name": "Caps — Yankees Rose & A's",
    "cats": [
      "Caps"
    ]
  },
  {
    "file": "859512502_122299945310059466_3104244256128635834_n.jpg",
    "name": "Caps — Padres Camo, Raiders & Stüssy",
    "cats": [
      "Caps"
    ]
  },
  {
    "file": "860225630_122299944968059466_1551566869150018111_n.jpg",
    "name": "Camo & Cream Caps",
    "cats": [
      "Caps"
    ]
  },
  {
    "file": "903612857_122303361200059466_4154983222789508648_n.jpg",
    "name": "Slide Wall — Orange, White & Teal",
    "cats": [
      "Slippers"
    ]
  },
  {
    "file": "903841321_122303679014059466_1473736208436748552_n.jpg",
    "name": "Denim Jorts — Light Wash & Black",
    "cats": [
      "Jorts"
    ]
  },
  {
    "file": "903872859_122303361176059466_3534732354436107290_n.jpg",
    "name": "Slides & Tees Rack",
    "cats": [
      "Slippers",
      "Shirt"
    ]
  },
  {
    "file": "903973319_122303361092059466_3298320551601511198_n.jpg",
    "name": "Teal Swoosh Slides",
    "cats": [
      "Slippers"
    ]
  },
  {
    "file": "904473079_122303679032059466_5694673429859624883_n.jpg",
    "name": "Denim Jorts — Distressed Blue",
    "cats": [
      "Jorts"
    ]
  },
  {
    "file": "904522118_122303361188059466_1330516993690251408_n.jpg",
    "name": "Slides — Red & White Pairs",
    "cats": [
      "Slippers"
    ]
  },
  {
    "file": "905128565_122303679008059466_3695107852532694302_n.jpg",
    "name": "Denim Jorts — Hanging Rack",
    "cats": [
      "Jorts"
    ]
  },
  {
    "file": "905979628_122303975378059466_785197817143601761_n.jpg",
    "name": "Apparel, Caps & Footwear Set",
    "cats": [
      "Jorts",
      "Slippers",
      "Caps"
    ]
  },
  {
    "file": "907889590_122304155840059466_828896126750674551_n.jpg",
    "name": "Teal Slides — Footwear Collection",
    "cats": [
      "Slippers"
    ]
  },
  {
    "file": "910778011_122304426758059466_4243651040651362805_n.jpg",
    "name": "New Arrivals — Jerseys & Jorts",
    "cats": [
      "Shirt",
      "Jorts"
    ]
  }
];


  // Replace the local sample picker with the live Supabase catalog when configured.
  let liveClient = null;
  const liveConfigured = window.supabase && window.VAPOR_SUPABASE_URL &&
    !window.VAPOR_SUPABASE_URL.includes('YOUR_') && window.VAPOR_SUPABASE_ANON_KEY &&
    !window.VAPOR_SUPABASE_ANON_KEY.includes('YOUR_');
  if (liveConfigured) {
    liveClient = window.supabase.createClient(window.VAPOR_SUPABASE_URL, window.VAPOR_SUPABASE_ANON_KEY);
    const { data: liveProducts, error: catalogError } = await liveClient.from('products')
      .select('*,product_images(*),product_variants(*)').eq('status','published').eq('available',true).order('created_at',{ascending:false});
    if (!catalogError && liveProducts) {
      const mapCat = {'T-Shirts':'Shirt','Hoodies':'Shirt','Pants':'Jorts','Denim Jorts':'Jorts','Shorts':'Jorts','Slippers':'Slippers','Caps':'Caps','Accessories':'Caps','Other Products':'Caps'};
      catalog = liveProducts.map(p => {
        const image = (p.product_images||[]).find(x=>x.is_main) || (p.product_images||[])[0];
        return {id:p.id,file:image?.url||'',name:p.name,cats:[mapCat[p.category]||'Shirt'],price:Number(p.price),variants:p.product_variants||[],images:(p.product_images||[]).map(x=>x.url)};
      });
      for (const p of catalog) prices[p.cats[0]] = p.price;
      if (!catalog.length) productGrid.innerHTML = '<p class="product-empty">No published products are available right now.</p>';
    } else if (catalogError) console.error('Could not load live products:',catalogError);
  }

  let selectedProduct = null;
  let orderItems = [];
  let orderText = '';

  /* ---------- Design picker ---------- */
  catalog.forEach((p, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'product-option';
    button.dataset.index = i;
    button.dataset.cats = p.cats.join('|');
    button.setAttribute('aria-pressed', 'false');

    const img = document.createElement('img');
    img.src = p.file.startsWith('http') ? p.file : `pictures/${p.file}`;
    img.alt = p.name;
    img.loading = 'lazy';
    img.decoding = 'async';

    const name = document.createElement('span');
    name.textContent = p.name;
    const note = document.createElement('small');
    note.textContent = p.cats.map((c) => `${c} ${peso(p.price || prices[c])}`).join(' · ').toUpperCase();

    button.append(img, name, note);
    productGrid.appendChild(button);
  });
  const options = [...productGrid.querySelectorAll('.product-option')];

  const empty = document.createElement('p');
  empty.className = 'product-empty';
  empty.textContent = 'No designs in this category yet.';
  empty.hidden = true;
  productGrid.after(empty);

  function applyFilter() {
    const type = category.value;
    let shown = 0;
    options.forEach((o) => {
      const match = !type || o.dataset.cats.split('|').includes(type);
      o.hidden = !match;
      if (match) shown++;
    });
    empty.hidden = shown > 0;
    productCount.textContent = type ? `${shown} ${type.toUpperCase()} DESIGN${shown === 1 ? '' : 'S'}` : `${shown} DESIGNS · TAP TO SELECT`;
    filterWrap.querySelectorAll('.filter-chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === type)));
  }

  function updateSizes(keep) {
    const list = (selectedProduct?.variants?.length ? selectedProduct.variants.map(v=>v.label).filter(Boolean) : (sizeOptions[category.value] || []));
    const prev = keep ? size.value : '';
    size.innerHTML = '<option value="">Choose a size</option>' + list.map((o) => `<option value="${o}">${o}</option>`).join('');
    if (prev && list.includes(prev)) size.value = prev;
    sizeHelp.textContent = selectedProduct?.variants?.length ? `Available options: ${list.join(', ')}. Price: ${peso(selectedProduct.price)} each.` : (sizeNotes[category.value] ? `${sizeNotes[category.value]} Price: ${peso(prices[category.value])} each.` : 'Choose a product type above to see its available sizes.');
  }

  function clearDesign() {
    selectedProduct = null;
    options.forEach((o) => o.setAttribute('aria-pressed', 'false'));
    preview.hidden = true;
    selectedLabel.textContent = 'No design selected yet. Pick a photo, or type an item name below.';
  }

  function showSelected(p) {
    options.forEach((o) => o.setAttribute('aria-pressed', String(catalog[o.dataset.index] === p)));
    const img = preview.querySelector('img');
    img.src = p.file.startsWith('http') ? p.file : `pictures/${p.file}`;
    img.alt = p.name;
    preview.querySelector('strong').textContent = p.name;
    preview.querySelector('small').textContent = category.value ? `${category.value.toUpperCase()} · ${peso(prices[category.value])} · choose your size below` : 'Choose a product type to continue';
    preview.hidden = false;
    selectedLabel.innerHTML = `Selected: <strong>${p.name}</strong>`;
  }

  function selectDesign(p) {
    selectedProduct = p;
    // Auto-set the product type when the photo only shows one kind of item.
    if (p.cats.length === 1 && category.value !== p.cats[0]) {
      category.value = p.cats[0];
      updateSizes(false);
      applyFilter();
    } else if (!category.value) {
      selectedLabel.innerHTML = `<strong>${p.name}</strong> shows ${p.cats.join(', ')}. Choose which product type you want.`;
    }
    itemName.value = p.name;
    showSelected(p);
  }

  productGrid.addEventListener('click', (e) => {
    const b = e.target.closest('.product-option');
    if (b) selectDesign(catalog[b.dataset.index]);
  });

  filterWrap.addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;
    category.value = chip.dataset.filter;
    category.dispatchEvent(new Event('change'));
  });

  category.addEventListener('change', () => {
    updateSizes(true);
    applyFilter();
    // A design that doesn't belong to the new type is cleared.
    if (selectedProduct && category.value && !selectedProduct.cats.includes(category.value)) {
      clearDesign();
      itemName.value = '';
    } else if (selectedProduct) {
      showSelected(selectedProduct);
    }
  });

  itemName.addEventListener('input', () => {
    if (selectedProduct && itemName.value !== selectedProduct.name) clearDesign();
  });
  $('#clear-design').addEventListener('click', () => { clearDesign(); itemName.value = ''; });

  /* ---------- Order list ---------- */
  function readCurrent() {
    if (!itemName.value.trim() || !category.value || !size.value) return null;
    const qty = Math.min(20, Math.max(1, parseInt($('#item-quantity').value, 10) || 1));
    return {
      category: category.value,
      name: itemName.value.trim(),
      size: size.value,
      qty,
      price: selectedProduct?.price ?? prices[category.value],
      productId: selectedProduct?.id || null,
      image: selectedProduct ? (selectedProduct.file.startsWith('http') ? selectedProduct.file : `pictures/${selectedProduct.file}`) : null
    };
  }

  function renderList() {
    orderItemsEl.innerHTML = '';
    orderItems.forEach((it, i) => {
      const li = document.createElement('li');
      const text = document.createElement('span');
      text.innerHTML = `<b></b><small></small>`;
      text.querySelector('b').textContent = it.name;
      text.querySelector('small').textContent = `${it.category} · Size ${it.size} · Qty ${it.qty} · ${peso(it.price * it.qty)}`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.dataset.remove = i;
      rm.setAttribute('aria-label', `Remove ${it.name}`);
      rm.textContent = '✕';
      li.append(text, rm);
      orderItemsEl.appendChild(li);
    });
    orderCount.textContent = orderItems.reduce((n, it) => n + it.qty, 0);
    $('#order-total').textContent = peso(orderItems.reduce((n, it) => n + it.price * it.qty, 0));
    orderList.hidden = orderItems.length === 0;
  }

  function resetItemFields() {
    clearDesign();
    itemName.value = '';
    category.value = '';
    updateSizes(false);
    applyFilter();
    $('#item-quantity').value = 1;
  }

  $('#add-item').addEventListener('click', () => {
    const item = readCurrent();
    if (!item) {
      alert_('Choose a product type, design (or type an item name) and a size first.');
      return;
    }
    orderItems.push(item);
    renderList();
    resetItemFields();
    selectedLabel.textContent = 'Item added. Pick another design or send your order below.';
  });

  orderItemsEl.addEventListener('click', (e) => {
    const rm = e.target.closest('[data-remove]');
    if (!rm) return;
    orderItems.splice(Number(rm.dataset.remove), 1);
    renderList();
  });

  function alert_(msg) {
    selectedLabel.textContent = msg;
    selectedLabel.classList.add('warn');
    setTimeout(() => selectedLabel.classList.remove('warn'), 2500);
  }

  /* ---------- Delivery details ---------- */
  function updateDelivery() {
    const delivery = preference.value === 'Shipping';
    deliveryBox.hidden = !delivery;
    deliveryInputs.forEach((i) => { i.required = delivery; });
  }
  preference.addEventListener('change', () => {
    updateDelivery();
    if (!deliveryBox.hidden) deliveryInputs.find((i) => !i.value)?.focus({ preventScroll: true });
  });
  updateDelivery();

  /* ---------- Remember customer details ---------- */
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (saved.name) $('#customer-name').value = saved.name;
    if (saved.phone) $('#customer-phone').value = saved.phone;
    if (saved.street) $('#del-street').value = saved.street;
    if (saved.barangay) $('#del-barangay').value = saved.barangay;
    if (saved.city) $('#del-city').value = saved.city;
    if (saved.province) $('#del-province').value = saved.province;
    if (saved.landmark) $('#del-landmark').value = saved.landmark;
  } catch (_) {}

  /* ---------- Submit ---------- */
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const items = orderItems.slice();
    const current = readCurrent();
    if (current) items.push(current);

    if (!items.length) {
      form.reportValidity();
      alert_('Add at least one item: product type, design and size.');
      return;
    }
    const name = $('#customer-name').value.trim();
    const phone = $('#customer-phone').value.trim();
    if (!name || !phone) { form.reportValidity(); return; }
    const isDelivery = preference.value === 'Shipping';
    if (isDelivery) {
      const missing = deliveryInputs.find((i) => !i.value.trim());
      if (missing) { missing.focus(); missing.reportValidity(); return; }
    }

    const addr = {
      street: $('#del-street').value.trim(),
      barangay: $('#del-barangay').value.trim(),
      city: $('#del-city').value.trim(),
      province: $('#del-province').value.trim(),
      landmark: $('#del-landmark').value.trim()
    };
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ name, phone, ...addr })); } catch (_) {}

    const lines = items.map((it, i) =>
      `${i + 1}. ${it.name}\n   Type: ${it.category} | Size: ${it.size} | Qty: ${it.qty} | ${peso(it.price * it.qty)}` +
      (it.image ? `\n   Photo: ${it.image}` : ''));
    orderText = [
      'VAPOR SPOT — ORDER REQUEST',
      `Name: ${name}`,
      `Contact number: ${phone}`,
      '',
      'ITEMS',
      ...lines,
      '',
      `TOTAL: ${peso(items.reduce((n, it) => n + it.price * it.qty, 0))} (excluding delivery fee, if any)`,
      '',
      `Preference: ${preference.value}`,
      ...(isDelivery ? [
        'DELIVERY ADDRESS',
        `Street/Purok: ${addr.street}`,
        `Barangay: ${addr.barangay}`,
        `Town/City: ${addr.city}`,
        `Province: ${addr.province}`,
        `Landmark: ${addr.landmark || 'None'}`
      ] : []),
      `Notes: ${$('#order-notes').value.trim() || 'None'}`,
      '',
      'Please confirm availability, pricing, and order arrangements. Thank you!'
    ].join('\n');
    summary.textContent = orderText;
    $('#copy-order').innerHTML = 'Copy order details <span>⧉</span>';
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (liveClient) {
      const total = items.reduce((n,it)=>n+it.price*it.qty,0);
      const orderPayload = {
        customer_name:name, customer_phone:phone, delivery_preference:preference.value,
        delivery_address:isDelivery?addr:{}, notes:$('#order-notes').value.trim(), total, status:'pending'
      };
      const {data: savedOrder, error: saveError} = await liveClient.from('orders').insert(orderPayload).select().single();
      if (saveError) { console.error(saveError); alert('Your order details are ready, but the online order could not be saved. Please copy the order details and send them to our Facebook page.'); return; }
      const rows = items.map(it=>({order_id:savedOrder.id,product_id:it.productId||null,product_name:it.name,category:it.category,variant_label:it.size,design:it.name,quantity:it.qty,unit_price:it.price,image_url:it.image}));
      const {error:itemError}=await liveClient.from('order_items').insert(rows);
      if(itemError){console.error(itemError);alert('Order reference was created, but item details could not be saved. Please contact the store.');return;}
      summary.textContent += `\n\nORDER REFERENCE: VS-${savedOrder.order_number}`;
    }
  });

  $('#copy-order').addEventListener('click', async () => {
    const done = () => { $('#copy-order').innerHTML = 'Copied! <span>✓</span>'; };
    try {
      await navigator.clipboard.writeText(orderText);
      done();
    } catch {
      const temp = document.createElement('textarea');
      temp.value = orderText;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
      done();
    }
  });

  /* ---------- Init ---------- */
  updateSizes(false);
  applyFilter();
  if (liveClient) {
    liveClient.channel('order-catalog-live').on('postgres_changes',{event:'*',schema:'public',table:'products'},()=>{ if (!orderItems.length) location.reload(); }).subscribe();
  }
  $('#year').textContent = new Date().getFullYear();

  const menu = $('.menu-toggle');
  const nav = $('#main-nav');
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
  }));
})();
