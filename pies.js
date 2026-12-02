
const products=[
{g:"savory",n:"Ветчина и сыр",p:[950,1425]},{g:"savory",n:"Курица и грибы",p:[950,1425]},
{g:"savory",n:"Мясо и рис/картофель",p:[950,1425]},{g:"savory",n:"Пицца",p:[950,1425]},
{g:"savory",n:"С белой рыбой и яйцом",p:[1500,2250]},{g:"savory",n:"Капуста и яйцо",p:[650,975]},
{g:"savory",n:"Картофель и грибы",p:[650,975]},{g:"savory",n:"Шпинат и сыр",p:[900,1350]},
{g:"sweet",n:"Яблоко и брусника",p:[850,1275]},{g:"sweet",n:"Яблоко, груша, корица",p:[850,1275]},
{g:"sweet",n:"Клубничный",p:[950,1425]},{g:"sweet",n:"Вишнёвый",p:[1100,1650]},
{g:"sweet",n:"Ягодный (малина, ежевика, смородина, клубника)",p:[1200,1800]},
{g:"sweet",n:"С творогом и грушей",p:[1100,1650]}];
const combos=[
{n:"Тройка хитов",d:"Ветчина и сыр\nКапуста и яйцо\nЯблоко и брусника",old:2450,p:2150},
{n:"Семейное чаепитие",d:"Один любой мясной пирог\nОдин овощной пирог (капуста и яйцо или картофель и грибы)\nОдин сладкий пирог на выбор — яблоко и брусника или груша, яблоко, корица",old:2450,p:2250},
{n:"Вегетарианский",d:"Капуста и яйцо или картофель и грибы на выбор\nШпинат и сыр\nЯблоко и брусника или яблоко, груша, корица на выбор",old:2400,p:2200},
{n:"Сытный квартет",d:"2 любых мясных пирога\n2 овощных пирога (капуста и яйцо, картофель и грибы)",old:3200,p:2950},
{n:"Сладкое чаепитие",d:"Яблоко брусника\nЯгодный\nКлубничный",old:3000,p:2800},
{n:"Для большой компании (10 пирогов)",d:"4 любых мясных пирога\n2 овощных пирога (картофель и грибы или капуста и яйцо)\nЯблоко и брусника\nВишнёвый\nКлубничный\nЯгодный",old:9200,p:8600,note:"Составы комбо-наборов изменению не подлежат."}];
const fmt=n=>n.toLocaleString("ru-RU")+" ₽";let cart={};
function add(n,p){cart[n]={q:(cart[n]?.q||0)+1,p};renderCart();document.getElementById("pie-cart").showModal();}
function change(n,d){if(!cart[n])return;cart[n].q+=d;if(cart[n].q<=0)delete cart[n];renderCart();}
function renderMenu(){for(const g of ["savory","sweet"]){document.getElementById(g).innerHTML=products.filter(x=>x.g===g).map(x=>`<div class="menu-row"><span class="menu-name">${x.n}</span><div class="menu-prices"><button class="price-btn" onclick="add('${x.n} — 1000 г',${x.p[0]})">${fmt(x.p[0])}<small>1000 г</small></button><button class="price-btn" onclick="add('${x.n} — 1500 г',${x.p[1]})">${fmt(x.p[1])}<small>1500 г</small></button></div></div>`).join("");}
document.getElementById("combos").innerHTML=combos.map(x=>`<article class="combo-group"><h3>${x.n}</h3><p>${x.d}</p>${x.note?`<p><b>${x.note}</b></p>`:""}<div class="combo-price"><span><span class="old-price">${fmt(x.old)}</span> <b>${fmt(x.p)}</b></span><button onclick="add('${x.n}',${x.p})">В корзину</button></div></article>`).join("");}
function renderCart(){const es=Object.entries(cart),total=es.reduce((s,[,v])=>s+v.q*v.p,0);document.getElementById("pie-cnt").textContent=es.reduce((s,[,v])=>s+v.q,0);
document.getElementById("pie-items").innerHTML=es.length?es.map(([n,v])=>`<div class="row"><span>${n}<br><small>${v.q} шт.</small></span><b>${fmt(v.q*v.p)}</b><button type="button" onclick="change('${n.replace(/'/g,"&#39;")}',-1)">−</button><button type="button" onclick="change('${n.replace(/'/g,"&#39;")}',1)">+</button></div>`).join(""):"Корзина пуста";document.getElementById("pie-total").textContent=fmt(total);}
document.getElementById("pie-delivery").onchange=e=>{let a=document.getElementById("pie-address");a.hidden=e.target.value!=="Доставка";a.required=!a.hidden;};
document.getElementById("pie-form").onsubmit=async e=>{e.preventDefault();const es=Object.entries(cart);if(!es.length){alert("Добавьте пироги в корзину");return;}const d=Object.fromEntries(new FormData(e.target));d.consent=!!d.consent;d.items=es.map(([n,v])=>({n,q:v.q+" шт.",s:v.q*v.p}));d.total=es.reduce((s,[,v])=>s+v.q*v.p,0);
try{const r=await fetch("order.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});if(!r.ok)throw 0;cart={};e.target.reset();renderCart();document.getElementById("pie-cart").close();alert("Спасибо! Заказ отправлен, мы свяжемся с вами для подтверждения.");}catch(err){alert("Не удалось отправить заказ. Позвоните нам, пожалуйста.");}};
renderMenu();renderCart();
