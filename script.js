const products = [
{name:"Church Flyer", price:3000, image:"/IMG-20260608-WA0011.jpg", type:"Flyer"},
{name:"Birthday Flyer", price:2000,image:"/file_00000000c9dc722fb588f099d8d3d098.png", type:"Flyer"},
{name:"Business Flyer", price:3000, image:"/20251118_103457.jpg", type:"Flyer"},
{name:"Edited Image", price:3000, image:"/AQO1Ab_OlIj1TKU4uDCnWcooWiKjBCfqGS7QexhUr8g--B8rKFFzbC0vHLuFBh6wj-t45UvWT01icvyF1aA22v6wWz40pU1Nmapo_NfxQr4le8ZvvfxGjSyc_gc2Q_Y.jpeg", type:"Design"},
{name:"Logo Design", price:8000, image:"/IMG_20260226_161750_523.jpg", type:"Design"},
{name:"Website Design", price:20000, image:"/Screenshot_20260605-181359.png", type:"Design"},
{name:"Business Card", price:3000, image:"/20260225_165337.jpg", type:"Other"},
{name:"Mod APKS", price:3000, image:"/IMG_20260608_173840_536.png", type:"Other"},
{name:"personal tutorial s", price:15500, image:"/IMG_20260608_173850_939.png", type:"Other"},
{name:"Video Editing", price:12000, 
 video:"/IMG_20260613_103040_828.mp4", 
 poster:"", 
 type:"Other"}
];

const container = document.getElementById("products");
const marqueeTrack = document.getElementById("marqueeTrack");

let selectedProduct = "";

/* DISPLAY PRODUCTS - video autoplays silently */
function displayProducts(list = products){
  container.innerHTML = "";
  list.forEach(p=>{
    const mediaHTML = p.video 
      ? `<video src="${p.video}" poster="${p.poster}" autoplay muted loop playsinline></video>`
      : `<img src="${p.image}" alt="${p.name}">`;
    
    container.innerHTML += `
    <div class="card glass" onclick="openCheckout('${p.name}', ${p.price})">
      ${mediaHTML}
      <h3>${p.name}</h3>
      <p>₦${p.price}</p>
      <button onclick="event.stopPropagation(); openCheckout('${p.name}', ${p.price})">
        Order
      </button>
    </div>`;
  });
}

/* MARQUEE - duplicate for seamless scroll */
function loadMarquee(){
  marqueeTrack.innerHTML = "";
  products.concat(products).forEach(p=>{
    marqueeTrack.innerHTML += `
    <div class="marquee-item">
      <p>${p.name}</p>
    </div>`;
  });
}

/* FILTER */
function filterProducts(type){
  if(type === "All") return displayProducts(products);
  const filtered = products.filter(p => p.type === type);
  displayProducts(filtered);
}

function openCheckout(name, price){
  selectedProduct = `${name} - ₦${price}`;
  document.getElementById("productTitle").innerText = selectedProduct;
  document.getElementById("checkout").classList.add("show");
}

function closeModal(){
  document.getElementById("checkout").classList.remove("show");
}

/* WHATSAPP */
function sendOrder(){
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const details = document.getElementById("details").value;

  if(!name || !phone){
    alert("Please enter your name and phone number");
    return;
  }

  const message = `Hello, I want to order:\n${selectedProduct}\nName: ${name}\nPhone: ${phone}\nDetails: ${details}`;
  const url = `https://wa.me/234913882944?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
  closeModal();
}

/* SEARCH */
document.getElementById("search").addEventListener("input", e=>{
  const value = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(value));
  displayProducts(filtered);
});

/* INIT */
displayProducts();
loadMarquee()