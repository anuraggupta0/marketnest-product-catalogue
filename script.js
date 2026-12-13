const grid=document.querySelector("#product-grid");
const searchInput=document.querySelector("#search-input");
const categoryFilter=document.querySelector("#category-filter");
const sortSelect=document.querySelector("#sort-select");
const resultCount=document.querySelector("#result-count");
const activeFilterLabel=document.querySelector("#active-filter-label");
const clearFilters=document.querySelector("#clear-filters");
const emptyState=document.querySelector("#empty-state");
const cartDrawer=document.querySelector("#cart-drawer");
const backdrop=document.querySelector("#drawer-backdrop");
const cartItems=document.querySelector("#cart-items");
const cartCount=document.querySelector("#cart-count");
const cartTotal=document.querySelector("#cart-total");
const checkoutButton=document.querySelector("#checkout-button");
const toast=document.querySelector("#toast");
const money=new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0});
let products=[];
let cart=loadCart();
let toastTimer;
function loadCart(){try{const saved=JSON.parse(localStorage.getItem("marketnest-cart")||"[]");return Array.isArray(saved)?saved.filter(x=>Number.isInteger(x.id)&&Number.isInteger(x.quantity)&&x.quantity>0):[]}catch{return []}}
function saveCart(){localStorage.setItem("marketnest-cart",JSON.stringify(cart))}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2100)}
function renderProducts(){
 const query=searchInput.value.trim().toLowerCase();
 const category=categoryFilter.value;
 let shown=products.filter(p=>p.name.toLowerCase().includes(query)&&(category==="all"||p.category===category));
 if(sortSelect.value==="price-asc")shown.sort((a,b)=>a.price-b.price);
 if(sortSelect.value==="price-desc")shown.sort((a,b)=>b.price-a.price);
 if(sortSelect.value==="rating")shown.sort((a,b)=>b.rating-a.rating);
 grid.innerHTML="";
 resultCount.textContent=`${shown.length} ${shown.length===1?"product":"products"}`;
 activeFilterLabel.textContent=query||category!=="all"?"Showing filtered finds":"Showing all finds";
 clearFilters.hidden=!(query||category!=="all"||sortSelect.value!=="featured");
 emptyState.hidden=shown.length!==0;
 shown.forEach(product=>{
  const card=document.createElement("article");card.className="product-card";
  card.innerHTML=`<div class="product-image-wrap"><img class="product-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy"><span class="product-category">${escapeHTML(product.category)}</span><button class="quick-add" type="button" data-add="${product.id}" aria-label="Add ${escapeHTML(product.name)} to cart">+</button></div><div class="product-info"><div class="product-title-row"><h3 class="product-title">${escapeHTML(product.name)}</h3><span class="product-rating"><span>★</span> ${Number(product.rating).toFixed(1)}</span></div><div class="product-meta"><strong class="product-price">${money.format(product.price)}</strong><span class="product-hint">A good everyday find</span></div></div>`;
  grid.appendChild(card);
 });
}
function renderCart(){
 const count=cart.reduce((sum,item)=>sum+item.quantity,0);
 const total=cart.reduce((sum,item)=>{const p=products.find(product=>product.id===item.id);return sum+(p?p.price*item.quantity:0)},0);
 cartCount.textContent=count;cartTotal.textContent=money.format(total);checkoutButton.disabled=count===0;
 if(!cart.length){cartItems.innerHTML='<div class="cart-empty"><span>▱</span><h3>Your cart is taking a nap.</h3><p>Add a few good finds to wake it up.</p></div>';return}
 cartItems.innerHTML="";
 cart.forEach(item=>{
  const p=products.find(product=>product.id===item.id);if(!p)return;
  const line=document.createElement("div");line.className="cart-line";
  line.innerHTML=`<img src="${escapeHTML(p.image)}" alt=""><div><h4>${escapeHTML(p.name)}</h4><span class="cart-line-price">${money.format(p.price)} each</span><div class="quantity-control"><button type="button" data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" type="button" data-remove="${p.id}">Remove</button>`;
  cartItems.appendChild(line);
 });
}
function addToCart(id){const existing=cart.find(item=>item.id===id);if(existing)existing.quantity++;else cart.push({id,quantity:1});saveCart();renderCart();const p=products.find(x=>x.id===id);showToast(`${p.name} added to your cart`)}
function openCart(){document.body.classList.add("drawer-open");cartDrawer.setAttribute("aria-hidden","false");document.querySelector("#cart-close").focus()}
function closeCart(){document.body.classList.remove("drawer-open");cartDrawer.setAttribute("aria-hidden","true");document.querySelector("#cart-open").focus()}
function resetFilters(){searchInput.value="";categoryFilter.value="all";sortSelect.value="featured";renderProducts()}
grid.addEventListener("click",event=>{const button=event.target.closest("[data-add]");if(button)addToCart(Number(button.dataset.add))});
cartItems.addEventListener("click",event=>{
 const qty=event.target.closest("[data-qty]");const remove=event.target.closest("[data-remove]");
 if(qty){const id=Number(qty.dataset.qty),item=cart.find(x=>x.id===id);if(!item)return;item.quantity+=Number(qty.dataset.change);if(item.quantity<1)cart=cart.filter(x=>x.id!==id)}
 if(remove)cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));
 saveCart();renderCart();
});
searchInput.addEventListener("input",renderProducts);categoryFilter.addEventListener("change",renderProducts);sortSelect.addEventListener("change",renderProducts);
clearFilters.addEventListener("click",resetFilters);document.querySelector("#empty-reset").addEventListener("click",resetFilters);
document.querySelector("#cart-open").addEventListener("click",openCart);document.querySelector("#cart-close").addEventListener("click",closeCart);backdrop.addEventListener("click",closeCart);
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&document.body.classList.contains("drawer-open"))closeCart();if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();searchInput.focus()}});
checkoutButton.addEventListener("click",()=>{if(cart.length)showToast("This is a demo catalogue — checkout is not connected.")});
document.querySelector("#year").textContent=new Date().getFullYear();
async function init(){
 try{
  const response=await fetch("products.json");if(!response.ok)throw new Error("Could not load products.json");
  products=await response.json();if(!Array.isArray(products))throw new Error("Product data is not a list");
  [...new Set(products.map(p=>p.category))].sort().forEach(category=>{const option=document.createElement("option");option.value=category;option.textContent=category;categoryFilter.appendChild(option)});
  cart=cart.filter(item=>products.some(p=>p.id===item.id));saveCart();renderProducts();renderCart();
 }catch(error){grid.innerHTML='<div class="loading-state">We could not load the catalogue. Please run this project with a local server.</div>';resultCount.textContent="Catalogue unavailable";console.error(error)}
}
init();



// Light / dark theme toggle with saved preference.
(() => {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  const savedTheme = localStorage.getItem("marketnest-theme");
  const initialTheme = savedTheme === "dark" || savedTheme === "light"
    ? savedTheme
    : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    const isDark = theme === "dark";
    toggle.innerHTML = isDark
      ? '<span class="theme-icon" aria-hidden="true">☀</span><span class="theme-label">Light mode</span>'
      : '<span class="theme-icon" aria-hidden="true">☾</span><span class="theme-label">Dark mode</span>';
    toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    toggle.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
  };

  applyTheme(initialTheme);
  toggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("marketnest-theme", nextTheme);
  });
})();
