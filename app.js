// [название, цена, тип, описание, порций/кг, фикс.вес, категории]
// тип: k=на вес, p=штуки, o=целый торт. Категории: berry chocolate nuts classic
const P=[
["Шоколадный сметанник",1700,"k","Шоколадный бисквит, сливочно-сметанный крем, глазурь из молочного шоколада",6,null,["chocolate","classic"]],
["Глинтвейн (сезонный)",1750,"k","Пряные бисквиты с виноградной пропиткой, крем-чиз, малина и ежевика, брусничная глазурь",6,null,["berry"]],
["Маковый лимончело",1700,"k","Маковые бисквиты и освежающий лимонный крем-чиз со сливками",6,null,["classic"]],
["Рафаэль",1750,"k","Бисквиты с миндальной мукой и амаретто, хрустящий слой, крем из белого шоколада, кокосовая стружка",6,null,["nuts"]],
["Баунтикс",1650,"k","Шоколадный бисквит и нежный кокосовый крем",6,null,["chocolate"]],
["Варенька",1700,"k","Ванильный бисквит, крем-чиз со сливками и варёной сгущёнкой, орехи (арахис, грецкий)",6,null,["nuts"]],
["Пломбир",1650,"k","Ванильный бисквит, клубничная начинка, крем как подтаявшее мороженое",6,null,["berry"]],
["Фисташка-малина",1750,"k","Бисквит с фисташковой пастой и миндальной мукой, малина и ежевика, крем-чиз. Украшение ягодами +500 ₽",6,null,["berry","nuts"]],
["Круглое Счастье Фирменный",1750,"k","Бисквит с грецкими орехами, крем из белого шоколада и сливок, немного брусники",6,null,["berry","nuts"]],
["Меренговый рулет",1400,"o","Нежный меренговый рулет с прослойкой крем-чиз со сливками и ягодами",0,"1 шт",["berry"]],
["Груша дор блю",1590,"k","Шифоновый бисквит, крем с сыром дор блю, кусочки груши, орешки кешью",6,null,["nuts"]],
["Шоколад-малина",1700,"k","Шоколадный бисквит, крем-чиз, прослойка из малины и ежевики. Декор кремом и голубикой, малиной за доплату",6,null,["chocolate","berry"]],
["Капкейки",180,"p","Ванильная или шоколадная основа, начинка на выбор: вишня, клубника, ежевика, малина, варёная сгущёнка",0,null,["berry"]],
["Трюфельный",1750,"k","Шоколадный бисквит, крем из шоколада и сливок",6,null,["chocolate"]],
["Прага",1750,"k","Шоколадный бисквит с ромовой пропиткой (не алкогольной), шоколадный крем, абрикосовый джем, глазурь",6,null,["chocolate","classic"]],
["Медовик",1450,"k","Пропитанные медовые коржи, нежный сливочно-сметанный крем",7,null,["classic"]],
["Графские развалины",1750,"k","Хрустящее безе, крем на сливочном масле и сгущённом молоке, чернослив и грецкий орех",6,null,["nuts","classic"]],
["Эстерхази",2650,"o","Классический рецепт: миндальные коржи, крем из сливочного масла и сгущённого молока, белый шоколад. 10-12 порций",0,"1.4 кг",["nuts","classic"]],
["Красный бархат с вишней",1700,"k","Коржи с какао, прослойка крем-чиз со сливками, вишня",6,null,["chocolate","berry"]],
["Чизкейк",1550,"k","Классический или шоколадный 1550 ₽/кг, черничный 1700 ₽/кг (укажите в комментарии)",6,null,["berry","chocolate"]],
["Наполеон",1200,"o","Коржи из слоёного теста, прослойка из заварного крема со сливками",0,"1 кг",["classic"]],
["Сметанник с брусникой и белым шоколадом",1700,"k","Ванильный бисквит, сливочно-сметанный крем, брусника, ганаш из белого шоколада",6,null,["berry"]],
["Чёрный лес",1700,"k","Шоколадные бисквиты с вишнёвым сиропом, вишнёвое конфи, взбитые сливки",6,null,["chocolate","berry","classic"]],
["Морковный торт",1700,"k","Слегка пряные бисквиты с морковью, изюмом и орехами, крем-чиз со сливками",6,null,["nuts"]]
];

const U={k:{step:0.5,min:1},p:{step:1,min:6},o:{step:1,min:1}};
const $=s=>document.querySelector(s);
const R=n=>n.toLocaleString("ru-RU")+" ₽";
let C={}; try{C=JSON.parse(localStorage.getItem("cart")||"{}")}catch(e){}
let filter="all";
const cats=p=>p[6]||[];

function getFiltered(){
  if(filter==="all") return P.map((_,i)=>i);
  return P.map((p,i)=>cats(p).includes(filter)?i:-1).filter(i=>i>=0);
}

function card(p,i){
  const t=p[2], w=t==="k", v=C[i]||0;
  const portions=w&&p[4]?`<br><small>~${p[4]} порций в 1 кг</small>`:"";
  const unit=t==="k"?" / кг":t==="p"?" / шт":"";
  let controls;
  if(v>0){
    controls=`<div class="qt">
      <button onclick="chg(${i},-1)">−</button>
      <span class="weight-val">${fmtVal(v,t)}</span>
      <button onclick="chg(${i},1)">+</button>
    </div>`;
  } else {
    controls=`<button class="btn" style="width:100%;margin-top:8px" onclick="chg(${i},1)">В корзину</button>`;
  }
  let calc="";
  if(w&&v===0){
    calc=`<div class="calc-wrap">
      <div class="calc-row"><label>Гостей:</label>
      <input type="number" min="1" id="g${i}" placeholder="10" onchange="calcWeight(${i},this.value)">
      <small>подобрать вес</small></div>
      <div class="calc-hint" id="h${i}"></div>
    </div>`;
  }
  return `<article class="card">
    <div class="ph"><img src="img/${i+1}.jpg" alt="${p[0]}" loading="lazy" onerror="this.remove()"></div>
    <button class="cut-btn">Разрез</button>
    <h3>${p[0]}</h3>
    <p>${p[3]}</p>
    <b>${R(p[1])}${unit}</b>
    ${portions}${calc}${controls}
  </article>`;
}

function fmtVal(v,t){return t==="k"?v.toFixed(1).replace(".0","")+" кг":v+" шт"}

function chg(i,d){
  const t=P[i][2],c=U[t];let v=C[i]||0;
  v=v===0?c.min:v+d*c.step;
  if(v<c.min)v=0;
  if(v<=0)delete C[i];else C[i]=v;
  try{localStorage.setItem("cart",JSON.stringify(C))}catch(e){}
  draw();
}

window.calcWeight=function(i,g){
  g=parseInt(g);const ppk=P[i][4]||6;
  if(!g||g<1){$(`#h${i}`).textContent="";return}
  let w=Math.ceil((g/ppk)*2)/2;if(w<1)w=1;
  $(`#h${i}`).textContent=`Рекомендуемый вес: ${w} кг`;
};

function total(){
  return Object.keys(C).reduce((t,i)=>{
    const p=P[i];return t+(p[2]==="o"?p[1]:p[1]*C[i]);
  },0);
}

function draw(){
  $("#grid").innerHTML=getFiltered().map(i=>card(P[i],i)).join("");
  const cnt={all:P.length,berry:0,chocolate:0,nuts:0,classic:0};
  P.forEach(p=>cats(p).forEach(c=>{if(cnt[c]!==undefined)cnt[c]++}));
  $("#count-all").textContent=cnt.all;
  $("#count-berry").textContent=cnt.berry;
  $("#count-chocolate").textContent=cnt.chocolate;
  $("#count-nuts").textContent=cnt.nuts;
  $("#count-classic").textContent=cnt.classic;

  const ids=Object.keys(C);
  $("#items").innerHTML=ids.map(i=>{
    const p=P[i],t=p[2],q=C[i];
    let sum=t==="o"?p[1]:p[1]*q;
    let lab=t==="k"?q+" кг":t==="p"?q+" шт":(p[5]||"1 шт");
    return `<div class="row">
      <div><div style="font-weight:600">${p[0]}</div><small>${lab}</small></div>
      <b>${R(sum)}</b>
      <button onclick="chg(${i},-1)">−</button>
      <button onclick="chg(${i},1)">+</button>
    </div>`;
  }).join("")||"<p style='text-align:center;color:#999'>Корзина пуста</p>";
  $("#total").textContent=R(total());
  $("#cnt").textContent=ids.length;
}

document.querySelectorAll(".filter-btn").forEach(b=>{
  b.onclick=()=>{
    document.querySelectorAll(".filter-btn").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");
    filter=b.dataset.filter;
    draw();
  };
});

$("#dl").onchange=e=>{
  $("#addr").hidden=$("#addr-label").hidden=e.target.value!=="Доставка";
  $("#addr").required=!$("#addr").hidden;
};

$("#f").onsubmit=async e=>{
  e.preventDefault();
  const ids=Object.keys(C);
  if(!ids.length)return alert("Добавьте торты в корзину");
  const d=Object.fromEntries(new FormData(e.target));
  d.consent=!!d.consent;
  // формат для order.php: items = [{n,q,s}]
  d.items=ids.map(i=>{
    const p=P[i],t=p[2],q=C[i];
    return {n:p[0],q:t==="k"?q+" кг":t==="p"?q+" шт":(p[5]||"1 шт"),s:t==="o"?p[1]:p[1]*q};
  });
  d.total=total();
  // фото → base64 (order.php ждёт d.photo = data:image/...)
  const fi=$("#photo-input");
  if(fi.files&&fi.files[0]){
    d.photo=await new Promise(r=>{const rd=new FileReader();rd.onload=()=>r(rd.result);rd.readAsDataURL(fi.files[0])});
  }
  try{
    const res=await fetch("order.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});
    if(!res.ok)throw 0;
    C={};try{localStorage.removeItem("cart")}catch(x){}
    e.target.reset();draw();$("#cart").close();
    alert("Спасибо! Заказ отправлен, мы свяжемся с вами для подтверждения.");
  }catch(x){
    alert("Не удалось отправить заказ. Позвоните нам, пожалуйста.");
  }
};

draw();
