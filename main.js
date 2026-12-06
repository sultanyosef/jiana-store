const t = (key, values) => window.miniappI18n?.t(key, values) ?? key;

const ASSET = 'https://assets.youcan.shop/stores/bacd0e33a17e74b2dbf57a91b66b851dea48d252/';
const categories = [
  { key: 'home', image: '8e98425b-4cf9-429c-9610-98a7526c5e8a-FFVGCo00BY1GHqANz6KcPbDlFHt.jpg?width=453' },
  { key: 'electronics', image: 'b6351ad7-06e9-4836-b79b-02f88d72a303-FFTyGIZ8AiNoMtVAL8cdqwynJd4.jpg?width=453' },
  { key: 'beauty', image: 'watermarked-img-17017222271262946320-FFU8AAyse8dwrbGDu5lQeMgfgnz.jpg?width=453' },
  { key: 'kids', image: 'atfal-FFcSmwNqEIpG9Ruye1e0DZMs1E5.jpg?width=453' },
  { key: 'fashion', image: '06483ea2-bbfc-4648-8d06-5e5de38d9a90-FFTzLxt2E6jVDi4OrS9qXu3mozU.jpg?width=453' }
];
const products = [
  { id: 'iceCream', category: 'home', price: 340, image: 'cd317705-6983-4e08-8f6f-3bb4b7b7cebd-FFWD3flYxaBS8e4hDRxTt9vpo2v.webp', url: 'aasarh-o-sanaah-ays-krym-o-aasarh-brtkal-alhdyth-bdman-aaamyn' },
  { id: 'fireAlarm', category: 'electronics', price: 120, image: '6bc5cc98-2c92-4e00-bd19-ca096a325f53-FFWFSUSSbarBvV4rIrEVyMH13ig.webp', url: 'ghaz-anthar-hryk-wi-fi-aan-tryk-ttbyk-goal' },
  { id: 'foamPump', category: 'home', price: 162, image: '8dcdad70-b9af-4b34-ab5f-dd37067104bc-FFWFF9sSZsGv7HArIlf4ThVDj0f.png', url: 'mdkh-fom-laslky-shdyd-bko-520oat-bbtartyn-bdman-aaam' },
  { id: 'boxing', category: 'kids', price: 165, image: '544fd543-b156-4f5c-897d-e9e00904fe3a-FFVQbl5JTvxctDsIZyS1VKkCFnn.webp', url: 'mdrb-almlakm-almosyk-althky' },
  { id: 'majlis', category: 'home', price: 230, image: '04f964a2-969b-45f0-89fd-06ba1038e7e3-FFVQg96NQT4Shg8QfAj6JBe863W.png', url: 'tkm-gls-ardy-aarby-fakhr-mgls' },
  { id: 'fitnessBand', category: 'electronics', price: 155, image: '3dfaf52a-4d0a-401a-b1f9-3ad06237d89c-FFVQdAtI6It71Ufrld1Fom12gLd.png', url: 'soar-ttbaa-alnshat-ayr' },
  { id: 'smartGlasses', category: 'electronics', price: 149, image: '6de06067-e613-410f-a5ea-67766ef16568-FFlDPJOJf7vCdqymmwR2DelBCkE.webp', url: 'smart-call-glasses' },
  { id: 'carHolder', category: 'electronics', price: 80, image: '7de484c6-745b-4766-b738-4252aecfc84e-FFlDlFRt4xqGher1qXorE7ENnS2.png', url: 'car-phone-holder-stand' },
  { id: 'neckMassager', category: 'beauty', price: 130, image: 'f7d490ea-3b7f-415c-ade3-b9ce40b49b67-FFysh0fePuiv3YeB9PUmQNjNlbF.webp', url: 'osad-tdlyk-alrkb-3-fy-1-maa-khasy-altskhyn-oaltdlyk-balahtzaz-oshd-alrkb-ldaam-alaamod-alfkry-oalastrkhaaa' },
  { id: 'airtab', category: 'electronics', price: 311, image: 'd42f4318-18b8-45ce-872f-72166a3f00bc-FFVLyurcPkn8AvqeeRWehOOsUmR.webp', url: 'tablt-airtap-air-8-pro-bdman-aaam-kybord-o-maos-blototh-8bos' },
  { id: 'su18', category: 'electronics', price: 349, image: '43624960-3787-4536-a4a3-f3cd83980761-FFWAkZGo7PUqDGjiivOPzDQflHR.png', url: 'tablt-su18-mgmoaa-hdaya-dman-aaam-9bos' },
  { id: 'tabletIphone', category: 'electronics', price: 225, image: '06b4dc03-f715-41f8-9cef-d353483e5d09-FFWCyDf06v4g2HzZx789l7hokCF.png', url: 'tablt-bkybord-shbyh-alayfon-max-i15-prodman-6-shhor' },
  { id: 'i16', category: 'electronics', price: 235, image: '13c2db62-bc34-404c-a8b7-9a515c2ab8bc-FFWCrQN6GjiySDzGZqjNZA811gg.webp', url: 'goal-i16-pro-max-alshash-alaamlak-7-bos-ydaam-shryh-alatsal-bak-mlhkat-mgany-kaml-dman-lmd-aaam' },
  { id: 'cheapPhone', category: 'electronics', price: 100, image: 'e69d82e7-2964-47f7-9e30-c6b83574e9b9-FFWChvXIPRneFKZbeL2M5qMJD44.png', url: 'arkhs-goal-balmmlk-dman-aaamyn-saar-gml-llkmy' },
  { id: 'maxtab', category: 'electronics', price: 440, image: 'e4dac97a-e688-49fa-bbbf-4adfa175571c-FFVM9ffmBCUgQoTbeT2n4p1VTzO.webp', url: 'tablt-12-bos-maxtab-70-pro-dman-aaam-bkybord-o-maos-blototh-mgmoaa-hdaya' },
  { id: 'carEmergency', category: 'car', price: 320, image: '0236aaa4-858e-4a3d-9c91-4336f8694212-FFWWnAtVmLbxK1zVRS1WLlOZl0b.webp', url: 'ghaz-altoary-alshaml-llsyar-2-mnfakh-toary-oaks-tlmyaa-alkarnoba-bsaar-bndl-oahd' },
  { id: 'impactWrench', category: 'car', price: 250, image: 'd51045e7-85ff-450c-bae8-6f652597318f-FFWWkj4fpnzitTIACSghgjmFW2E.png', url: 'boss-148v-impact-wrench' },
  { id: 'carPolish', category: 'car', price: 105, image: 'd3587eb0-cba9-4fca-bdb5-d2b7b8d50e8a-FFWWj3dJ1jpr5u9hXBeTTFlKyMf.webp', url: 'sord-bro-3-fy-1-mzyl-alklh-oalbkaa-omlmaa-alsyar-500-ml' },
  { id: 'carVacuum', category: 'car', price: 125, image: '0c7ed7d7-28f3-414f-8196-4b858503158d-FFWWgltjyuj1nmFJDg3brUmYQ00.png', url: 'mkns-khrbayy-sghyr-mhmol-aaaly-algod-bmnfth-usb-bko-shft-aaaly-otaaml-bnthamy-alshft-algaf-oalrtb' },
  { id: 'carPlay', category: 'car', price: 175, image: 'c3e5c6b2-240b-4685-b6ca-735a2f60fc8c-FFWWf7FjljCmNzK0cqdz2QUkYT8.png', url: 'mhol-carplay-allaslky-algdyd-4-fy-1' },
  { id: 'carCare', category: 'car', price: 172, image: '3c5a9b6d-bbbb-4940-9b50-21deac7c31a6-FFWWZMC5mkrrtFcRJw6uWFKCeNa.webp', url: 'bkg-alaanay-oaltak-llsyar-2-fy-1-ada-tnthyf-otlmyaa-zgag-alsyar-althky-mozaa-tak-omhol-khrbaaa-mtaadd-almnafth' },
  { id: 'carTrash', category: 'car', price: 99, image: '7521660d-13f8-4752-8c68-6ae307383276-FFWUWzotLAUmFe9aQFpqLJQhENn.jpg', url: 'sl-mhmlat-sghyr-omkhss-llsyar-mhmol-okhfyf-alozn-omtyn-okabl-llty-oaltaalyk-algdyd' },
  { id: 'triplePack', category: 'car', price: 225, image: '2f6f40d1-e48b-4620-93e4-f3ea08848db3-FFW70gNHhD3hyVmH46sKH99PfZz.png', url: 'albak-althlathy-almtkaml-bdman-aaamyn-mkns-31-mkns-mhmol-mnthf-bkhar-tag' },
  { id: 'quranPen', category: 'islamic', price: 365, image: '01809dd8-d455-47ec-853d-c3d5b7915d01-FFys2iK2MyExm8cGKq7vEgExS9z.webp', url: 'mgmoaa-klm-kary-alkran-alkrym-maa-khatm-tsbyh' },
  { id: 'tasbeeh', category: 'islamic', price: 133, image: '348ea81d-868e-465e-bd99-5ff17f301ba5-FFyry4bNxOhENNSBcKL0fmdpJam.webp', url: 'aard-2-khatm-tsbyh' },
  { id: 'prayerGame', category: 'islamic', price: 95, image: '6e69ae38-3875-4b6a-aed3-21fd912dfc84-FFz0KrDhjcyv3sH9y9jRgJdfTCI.webp', url: 'laab-alsla-altaalymy' }
];

const categoryMeta = {
  home: { rating: '4.8', reviewCount: 24 },
  electronics: { rating: '4.7', reviewCount: 31 },
  beauty: { rating: '4.9', reviewCount: 18 },
  kids: { rating: '4.8', reviewCount: 16 },
  car: { rating: '4.6', reviewCount: 22 },
  islamic: { rating: '4.9', reviewCount: 14 }
};
const reviewSets = {
  home: [['sara', 'homeOne', 'recent'], ['mohammed', 'homeTwo', 'month']],
  electronics: [['mohammed', 'electronicsOne', 'recent'], ['noura', 'electronicsTwo', 'months']],
  beauty: [['noura', 'beautyOne', 'recent'], ['sara', 'beautyTwo', 'month']],
  kids: [['reem', 'kidsOne', 'recent'], ['sara', 'kidsTwo', 'months']],
  car: [['abdullah', 'carOne', 'recent'], ['mohammed', 'carTwo', 'month']],
  islamic: [['noura', 'islamicOne', 'recent'], ['reem', 'islamicTwo', 'months']]
};

let cart = [];
let activeFilter = 'all';
let currentSlide = 0;
let selectedProduct = null;
let slideTimer;
const money = value => `${new Intl.NumberFormat('ar-SA').format(value)} ر.س`;
const productName = item => t(`products.${item.id}`);
const imageUrl = file => `${ASSET}${file}`;
function setSafeImage(image, source, fallback) {
  image.onerror = () => { image.onerror = null; image.src = fallback; };
  image.src = source;
}
const productLink = item => `https://jianaa.com/products/${item.url}`;

function renderSlider() {
  const track = document.getElementById('slideTrack');
  const dots = document.getElementById('slideDots');
  if (!track || !dots) return;
  const slides = [products[0], products[9], products[15], products[24]];
  track.replaceChildren(...slides.map(item => {
    const slide = document.createElement('div');
    slide.className = 'slide';
    const image = document.createElement('img');
    setSafeImage(image, imageUrl(item.image), imageUrl(products[0].image)); image.alt = productName(item); image.loading = 'lazy';
    const caption = document.createElement('span'); caption.className = 'slide-caption'; caption.textContent = t('slider.caption');
    slide.append(image, caption);
    return slide;
  }));
  dots.replaceChildren(...slides.map((_, index) => {
    const dot = document.createElement('button'); dot.type = 'button'; dot.className = `slide-dot${index === currentSlide ? ' active' : ''}`;
    dot.setAttribute('aria-label', `${t('slider.choose')} ${index + 1}`); dot.addEventListener('click', () => showSlide(index));
    return dot;
  }));
  updateSlider(slides.length);
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide((currentSlide + 1) % slides.length), 6000);
}
function updateSlider(total) {
  const track = document.getElementById('slideTrack');
  if (track) track.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.slide-dot').forEach((dot, index) => dot.classList.toggle('active', index === currentSlide));
}
function showSlide(index) {
  currentSlide = index;
  updateSlider(4);
}

function renderCategories() {
  const grid = document.getElementById('categoryGrid');
  if (!grid) return;
  grid.replaceChildren(...categories.map(category => {
    const card = document.createElement('a'); card.className = 'category-card'; card.href = '#featured';
    const imageWrap = document.createElement('div'); imageWrap.className = 'category-image';
    const image = document.createElement('img'); setSafeImage(image, imageUrl(category.image), imageUrl(categories[0].image)); image.alt = t(`categoriesData.${category.key}`); image.loading = 'lazy'; imageWrap.append(image);
    const name = document.createElement('span'); name.className = 'category-name'; name.textContent = t(`categoriesData.${category.key}`);
    card.append(imageWrap, name);
    card.addEventListener('click', () => { activeFilter = category.key; renderFilters(); renderFeatured(); });
    return card;
  }));
}
function makeProductCard(item, featured = false) {
  const card = document.createElement('article'); card.className = 'product-card';
  const link = document.createElement('a'); link.className = 'product-image-wrap'; link.href = productLink(item); link.target = '_blank'; link.rel = 'noopener'; link.setAttribute('aria-label', productName(item));
  const image = document.createElement('img'); setSafeImage(image, imageUrl(item.image), imageUrl(products[0].image)); image.alt = productName(item); image.loading = 'lazy'; link.append(image);
  if (featured) { const badge = document.createElement('span'); badge.className = 'sale-badge'; badge.textContent = t('featured.title'); link.append(badge); }
  const info = document.createElement('div'); info.className = 'product-info';
  const title = document.createElement('h3'); title.className = 'product-title'; title.textContent = productName(item);
  const details = document.createElement('button'); details.className = 'details-button'; details.type = 'button'; details.textContent = t('common.details'); details.addEventListener('click', () => openProductDetails(item));
  const meta = document.createElement('div'); meta.className = 'product-meta';
  const price = document.createElement('strong'); price.className = 'price'; price.textContent = money(item.price);
  const add = document.createElement('button'); add.className = 'add-button'; add.type = 'button'; add.textContent = '+'; add.title = t('common.add'); add.setAttribute('aria-label', t('common.add')); add.addEventListener('click', () => addToCart(item));
  meta.append(price, add); info.append(title, details, meta); card.append(link, info); return card;
}
function renderGrid(id, list, featured = false) {
  const grid = document.getElementById(id); if (!grid) return;
  if (!list.length) { const empty = document.createElement('p'); empty.className = 'product-empty'; empty.textContent = t('common.noResults'); grid.replaceChildren(empty); return; }
  grid.replaceChildren(...list.map(item => makeProductCard(item, featured)));
}
function renderFilters() {
  const holder = document.getElementById('filterPills'); if (!holder) return;
  const options = [{ key: 'all', label: t('common.all') }, ...categories.map(c => ({ key: c.key, label: t(`categoriesData.${c.key}`) }))];
  holder.replaceChildren(...options.map(option => {
    const button = document.createElement('button'); button.type = 'button'; button.className = `filter-pill${activeFilter === option.key ? ' active' : ''}`; button.textContent = option.label; button.setAttribute('role', 'tab'); button.setAttribute('aria-selected', String(activeFilter === option.key));
    button.addEventListener('click', () => { activeFilter = option.key; renderFilters(); renderFeatured(); }); return button;
  }));
}
function renderFeatured() {
  const query = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  let list = activeFilter === 'all' ? products.slice(0, 8) : products.filter(item => item.category === activeFilter).slice(0, 8);
  if (query) list = products.filter(item => productName(item).toLowerCase().includes(query));
  renderGrid('featuredGrid', list, true);
}

function getProductMeta(item) {
  return categoryMeta[item.category] || { rating: '4.8', reviewCount: 12 };
}
function renderReviews(category) {
  const holder = document.getElementById('reviewList');
  if (!holder) return;
  const rows = reviewSets[category] || reviewSets.home;
  holder.replaceChildren(...rows.map(([nameKey, textKey, dateKey]) => {
    const review = document.createElement('article'); review.className = 'review-card';
    const head = document.createElement('div'); head.className = 'review-head';
    const identity = document.createElement('div'); identity.className = 'review-identity';
    const name = document.createElement('strong'); name.textContent = t(`reviews.names.${nameKey}`);
    const verified = document.createElement('span'); verified.textContent = t('productDetails.verified');
    identity.append(name, verified);
    const date = document.createElement('time'); date.textContent = t(`reviews.dates.${dateKey}`);
    head.append(identity, date);
    const stars = document.createElement('div'); stars.className = 'review-stars'; stars.textContent = '★★★★★'; stars.setAttribute('aria-label', t('productDetails.ratingLabel', { rating: '5.0' }));
    const text = document.createElement('p'); text.textContent = t(`reviews.texts.${textKey}`);
    review.append(head, stars, text);
    return review;
  }));
}
function updateProductSchema(item, description, meta) {
  const schema = document.getElementById('productSchema');
  if (!schema) return;
  schema.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: productName(item),
    image: [imageUrl(item.image)],
    description,
    brand: { '@type': 'Brand', name: 'جيانا ستور' },
    offers: { '@type': 'Offer', priceCurrency: 'SAR', price: String(item.price), availability: 'https://schema.org/InStock', url: productLink(item) },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: meta.rating, reviewCount: meta.reviewCount },
    review: { '@type': 'Review', author: { '@type': 'Person', name: t('reviews.names.sara') }, reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' }, reviewBody: t('reviews.texts.homeOne') }
  });
}
function openProductDetails(item) {
  const modal = document.getElementById('productModal');
  const backdrop = document.getElementById('productModalBackdrop');
  if (!modal || !backdrop) return;
  selectedProduct = item;
  const meta = getProductMeta(item);
  const description = t(`productDescriptions.${item.id}`);
  const image = document.getElementById('detailImage');
  if (image) { setSafeImage(image, imageUrl(item.image), imageUrl(products[0].image)); image.alt = productName(item); }
  const category = document.getElementById('detailCategory'); if (category) category.textContent = t(`categoriesData.${item.category}`);
  const title = document.getElementById('detailTitle'); if (title) title.textContent = productName(item);
  const descriptionEl = document.getElementById('detailDescription'); if (descriptionEl) descriptionEl.textContent = description;
  const price = document.getElementById('detailPrice'); if (price) price.textContent = money(item.price);
  const stars = document.getElementById('detailStars'); if (stars) { stars.textContent = '★'.repeat(Math.round(Number(meta.rating))) + '☆'.repeat(5 - Math.round(Number(meta.rating))); stars.setAttribute('aria-label', t('productDetails.ratingLabel', { rating: meta.rating })); }
  const rating = document.getElementById('detailRating'); if (rating) rating.textContent = meta.rating;
  const count = document.getElementById('detailReviewCount'); if (count) count.textContent = t('productDetails.reviewCount', { count: meta.reviewCount });
  renderReviews(item.category); updateProductSchema(item, description, meta);
  const metaDescription = document.querySelector('meta[name="description"]'); if (metaDescription) metaDescription.content = description;
  document.title = `${productName(item)} | ${t('brand.name')} ${t('brand.store')}`;
  toggleCart(false); modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); backdrop.hidden = false; document.body.classList.add('product-modal-open');
  document.getElementById('closeProductModal')?.focus();
}
function closeProductDetails() {
  const modal = document.getElementById('productModal');
  const backdrop = document.getElementById('productModalBackdrop');
  if (!modal || !backdrop) return;
  modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); backdrop.hidden = true; document.body.classList.remove('product-modal-open');
  document.title = t('meta.title');
  const metaDescription = document.querySelector('meta[name="description"]'); if (metaDescription) metaDescription.content = t('meta.description');
  const schema = document.getElementById('productSchema'); if (schema) schema.textContent = '{}';
  selectedProduct = null;
}

function saveCart() { try { return miniappsAI.storage.setItem('cart', JSON.stringify(cart)); } catch (error) { return Promise.resolve(); } }
async function loadCart() {
  try { const raw = await miniappsAI.storage.getItem('cart'); cart = raw ? JSON.parse(raw) : []; if (!Array.isArray(cart)) cart = []; }
  catch (error) { cart = []; }
  updateCartUI();
}
function addToCart(item) {
  const found = cart.find(row => row.id === item.id); if (found) found.quantity += 1; else cart.push({ id: item.id, quantity: 1 });
  saveCart(); updateCartUI(); showToast(t('common.added'));
}
function updateQuantity(id, delta) {
  const row = cart.find(item => item.id === id); if (!row) return;
  row.quantity += delta; if (row.quantity <= 0) cart = cart.filter(item => item.id !== id);
  saveCart(); updateCartUI();
}
function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0); const countEl = document.getElementById('cartCount'); if (countEl) countEl.textContent = count;
  const items = document.getElementById('cartItems'), empty = document.getElementById('cartEmpty'), summary = document.getElementById('cartSummary'); if (!items || !empty || !summary) return;
  empty.hidden = cart.length > 0; summary.hidden = cart.length === 0; items.hidden = cart.length === 0;
  items.replaceChildren(...cart.map(row => {
    const item = products.find(product => product.id === row.id); if (!item) return document.createDocumentFragment();
    const el = document.createElement('div'); el.className = 'cart-row'; const image = document.createElement('img'); setSafeImage(image, imageUrl(item.image), imageUrl(products[0].image)); image.alt = productName(item);
    const body = document.createElement('div'); const title = document.createElement('h4'); title.textContent = productName(item); const price = document.createElement('p'); price.textContent = money(item.price * row.quantity);
    const controls = document.createElement('div'); controls.className = 'quantity-control'; const minus = document.createElement('button'); minus.type = 'button'; minus.textContent = '−'; const qty = document.createElement('span'); qty.textContent = row.quantity; const plus = document.createElement('button'); plus.type = 'button'; plus.textContent = '+';
    minus.addEventListener('click', () => updateQuantity(item.id, -1)); plus.addEventListener('click', () => updateQuantity(item.id, 1)); controls.append(minus, qty, plus); body.append(title, price, controls);
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'remove-item'; remove.textContent = '×'; remove.title = t('cart.remove'); remove.setAttribute('aria-label', t('cart.remove')); remove.addEventListener('click', () => { cart = cart.filter(product => product.id !== item.id); saveCart(); updateCartUI(); });
    el.append(image, body, remove); return el;
  }));
  const total = cart.reduce((sum, row) => { const item = products.find(product => product.id === row.id); return sum + (item ? item.price * row.quantity : 0); }, 0); const totalEl = document.getElementById('cartTotal'); if (totalEl) totalEl.textContent = money(total);
}
function toggleCart(open) {
  const drawer = document.getElementById('cartDrawer'), backdrop = document.getElementById('drawerBackdrop'); if (!drawer || !backdrop) return;
  drawer.classList.toggle('open', open); drawer.setAttribute('aria-hidden', String(!open)); backdrop.hidden = !open; document.body.classList.toggle('drawer-open', open);
}
let toastTimer;
function showToast(message) { const toast = document.getElementById('toast'); if (!toast) return; toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2400); }

function init() {
  renderSlider(); renderCategories(); renderFilters(); renderFeatured(); renderGrid('mobileGrid', products.slice(9, 15)); renderGrid('carGrid', products.filter(item => item.category === 'car').slice(0, 8)); renderGrid('islamicGrid', products.filter(item => item.category === 'islamic'));
  loadCart();
  document.getElementById('prevSlide')?.addEventListener('click', () => showSlide((currentSlide + 3) % 4));
  document.getElementById('nextSlide')?.addEventListener('click', () => showSlide((currentSlide + 1) % 4));
  document.getElementById('cartButton')?.addEventListener('click', () => toggleCart(true)); document.getElementById('closeCart')?.addEventListener('click', () => toggleCart(false)); document.getElementById('drawerBackdrop')?.addEventListener('click', () => toggleCart(false)); document.getElementById('continueShopping')?.addEventListener('click', () => toggleCart(false));
  document.getElementById('checkoutButton')?.addEventListener('click', () => showToast(t('cart.checkoutHint')));
  document.getElementById('menuButton')?.addEventListener('click', () => document.getElementById('mainNav')?.classList.toggle('open'));
  document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => document.getElementById('mainNav')?.classList.remove('open')));
  document.getElementById('searchButton')?.addEventListener('click', () => { const bar = document.getElementById('searchForm'); bar?.classList.toggle('open'); document.getElementById('searchInput')?.focus(); });
  document.getElementById('searchInput')?.addEventListener('input', renderFeatured);
  document.getElementById('clearSearch')?.addEventListener('click', () => { const input = document.getElementById('searchInput'); if (input) { input.value = ''; renderFeatured(); input.focus(); } });
  document.getElementById('closeProductModal')?.addEventListener('click', closeProductDetails);
  document.getElementById('productModalBackdrop')?.addEventListener('click', closeProductDetails);
  document.getElementById('detailAdd')?.addEventListener('click', () => { if (selectedProduct) { addToCart(selectedProduct); closeProductDetails(); } });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && selectedProduct) closeProductDetails(); });
}

document.addEventListener('DOMContentLoaded', init);
