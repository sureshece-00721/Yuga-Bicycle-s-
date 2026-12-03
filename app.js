
const products=[
{id:1,name:"Yuga Trail MTB 27.5",type:"Mountain Bikes",price:12499,icon:"🚵",desc:"All-round mountain bike for everyday rides and trails."},
{id:2,name:"Yuga CityRide 26",type:"City Bikes",price:8499,icon:"🚲",desc:"Comfortable everyday bicycle for city commutes."},
{id:3,name:"Yuga Junior 20",type:"Kids Bikes",price:5499,icon:"🚴",desc:"A fun, sturdy bicycle for young riders."},
{id:4,name:"Yuga RoadPro 700C",type:"Road Bikes",price:18999,icon:"🚴‍♂️",desc:"Light, fast road-style bicycle for longer rides."},
{id:5,name:"Adjustable Bike Helmet",type:"Accessories",price:899,icon:"🪖",desc:"Comfort-fit protective helmet for daily cycling."},
{id:6,name:"Front & Rear LED Light Set",type:"Accessories",price:499,icon:"💡",desc:"Rechargeable lights for improved visibility."},
{id:7,name:"Steel U-Lock",type:"Accessories",price:699,icon:"🔒",desc:"Everyday bicycle security lock."},
{id:8,name:"Floor Pump with Gauge",type:"Accessories",price:799,icon:"🛠️",desc:"Handy pump for regular tyre maintenance."}
];
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
function cartGet(){try{return JSON.parse(localStorage.getItem("yuga-cart")||"[]")}catch{return[]}}
function cartSave(c){localStorage.setItem("yuga-cart",JSON.stringify(c));cartCount()}
function cartCount(){document.querySelectorAll("[data-count]").forEach(e=>e.textContent=cartGet().reduce((s,x)=>s+x.qty,0))}
function addCart(id){let c=cartGet(),i=c.find(x=>x.id===id);if(i)i.qty++;else c.push({id,qty:1});cartSave(c);alert("Added to your cart!")}
function card(p){return `<article class="product"><div class="visual">${p.icon}</div><p class="muted">${p.type}</p><h3>${p.name}</h3><p class="muted">${p.desc}</p><div class="price">${money(p.price)}</div><button class="btn primary" onclick="addCart(${p.id})">Add to cart</button></article>`}
function render(sel,arr){let e=document.querySelector(sel);if(e)e.innerHTML=arr.map(card).join("")}
document.addEventListener("DOMContentLoaded",()=>{
cartCount();render("#featured",products.slice(0,4));render("#catalogue",products);
let menu=document.querySelector(".menu"),links=document.querySelector(".links");menu?.addEventListener("click",()=>links.classList.toggle("open"));
const search=document.querySelector("#search"),filter=document.querySelector("#filter");
function apply(){let q=(search?.value||"").toLowerCase(),t=filter?.value||"All";render("#catalogue",products.filter(p=>(p.name+" "+p.desc).toLowerCase().includes(q)&&(t==="All"||p.type===t)))}
search?.addEventListener("input",apply);filter?.addEventListener("change",apply);
if(document.querySelector("#cart-items")){function draw(){let c=cartGet(),box=document.querySelector("#cart-items");if(!c.length){box.innerHTML='<div class="empty"><h3>Your cart is empty</h3><p class="muted">Find your next ride in our shop.</p><a class="btn primary" href="shop.html">Browse bikes</a></div>';document.querySelector("#total").textContent=money(0);return}
box.innerHTML=c.map(x=>{let p=products.find(y=>y.id===x.id);return `<div class="cartrow"><div><b>${p.name}</b><div class="muted">${money(p.price)} each</div></div><input class="qty" type="number" min="1" value="${x.qty}" aria-label="Quantity" onchange="setQty(${x.id},this.value)"><b class="line">${money(p.price*x.qty)} <button class="btn secondary" style="padding:5px 8px" onclick="delItem(${x.id})">Remove</button></b></div>`}).join("");
document.querySelector("#total").textContent=money(c.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0))}
window.setQty=(id,q)=>{let c=cartGet();c.find(x=>x.id===id).qty=Math.max(1,Number(q)||1);cartSave(c);draw()};window.delItem=id=>{cartSave(cartGet().filter(x=>x.id!==id));draw()};draw();
document.querySelector("#checkout")?.addEventListener("click",()=>alert("Demo checkout only. Connect a payment gateway and order-management backend before accepting live orders."))}
});
