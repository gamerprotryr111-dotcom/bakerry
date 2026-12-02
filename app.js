// Каталог: [название, цена/кг, тип, описание, порций_на_1кг, вес_фикс, категории]
// тип: "k" = на вес (от 1 кг, шаг 500 г), "p" = штуки (от 6), "o" = целый торт
// категории: berry, chocolate, nuts, classic
const P = [
  ["Шоколадный сметанник", 1700, "k", "Шоколадный бисквит, сливочно-сметанный крем, глазурь из молочного шоколада", 6, null, ["chocolate","classic"]],
  ["Глинтвейн (сезонный)", 1750, "k", "Пряные бисквиты с виноградной пропиткой, крем-чиз, малина и ежевика, брусничная глазурь", 6, null, ["berry"]],
  ["Маковый лимончело", 1700, "k", "Маковые бисквиты и освежающий лимонный крем-чиз со сливками", 6, null, ["classic"]],
  ["Рафаэль", 1750, "k", "Бисквиты с миндальной мукой и амаретто, хрустящий слой, крем из белого шоколада, кокосовая стружка", 6, null, ["nuts"]],
  ["Баунтикс", 1650, "k", "Шоколадный бисквит и нежный кокосовый крем", 6, null, ["chocolate"]],
  ["Варенька", 1700, "k", "Ванильный бисквит, крем-чиз со сливками и варёной сгущёнкой, орехи (арахис, грецкий)", 6, null, ["nuts"]],
  ["Пломбир", 1650, "k", "Ванильный бисквит, клубничная начинка, крем как подтаявшее мороженое", 6, null, ["berry"]],
  ["Фисташка-малина", 1750, "k", "Бисквит с фисташковой пастой и миндальной мукой, малина и ежевика, крем-чиз. Украшение ягодами +500 ₽", 6, null, ["berry","nuts"]],
  ["Круглое Счастье Фирменный", 1750, "k", "Бисквит с грецкими орехами, крем из белого шоколада и сливок, немного брусники", 6, null, ["berry","nuts"]],
  ["Меренговый рулет", 1400, "o", "Нежный меренговый рулет с прослойкой крем-чиз со сливками и ягодами", 0, "1 шт", ["berry"]],
  ["Груша дор блю", 1590, "k", "Шифоновый бисквит, крем с сыром дор блю, кусочки груши, орешки кешью", 6, null, ["nuts"]],
  ["Шоколад-малина", 1700, "k", "Шоколадный бисквит, крем-чиз, прослойка из малины и ежевики. Декор кремом и голубикой, малиной за доплату", 6, null, ["chocolate","berry"]],
  ["Капкейки", 180, "p", "Ванильная или шоколадная основа, начинка на выбор: вишня, клубника, ежевика, малина, варёная сгущёнка", 0, null, ["berry"]],
  ["Трюфельный", 1750, "k", "Шоколадный бисквит, крем из шоколада и сливок", 6, null, ["chocolate"]],
  ["Прага", 1750, "k", "Шоколадный бисквит с ромовой пропиткой (не алкогольной), шоколадный крем, абрикосовый джем, глазурь", 6, null, ["chocolate","classic"]],
  ["Медовик", 1450, "k", "Пропитанные медовые коржи, нежный сливочно-сметанный крем", 7, null, ["classic"]],
  ["Графские развалины", 1750, "k", "Хрустящее безе, крем на сливочном масле и сгущённом молоке, чернослив и грецкий орех", 6, null, ["nuts","classic"]],
  ["Эстерхази", 2650, "o", "Классический рецепт: миндальные коржи, крем из сливочного масла и сгущённого молока, белый шоколад. 10-12 порций", 0, "1.4 кг", ["nuts","classic"]],
  ["Красный бархат с вишней", 1700, "k", "Коржи с какао, прослойка крем-чиз со сливками, вишня", 6, null, ["chocolate","berry"]],
  ["Чизкейк", 1550, "k", "Классический или шоколадный 1550 ₽/кг, черничный 1700 ₽/кг (укажите в комментарии)", 6, null, ["berry","chocolate"]],
  ["Наполеон", 1200, "o", "Коржи из слоёного теста, прослойка из заварного крема со сливками", 0, "1 кг", ["classic"]],
  ["Сметанник с брусникой и белым шоколадом", 1700, "k", "Ванильный бисквит, сливочно-сметанный крем, брусника, ганаш из белого шоколада", 6, null, ["berry"]],
  ["Чёрный лес", 1700, "k", "Шоколадные бисквиты с вишнёвым сиропом, вишнёвое конфи, взбитые сливки", 6, null, ["chocolate","berry","classic"]],
  ["Морковный торт", 1700, "k", "Слегка пряные бисквиты с морковью, изюмом и орехами, крем-чиз со сливками", 6, null, ["nuts"]]
];

const U = {
  k: { unit: "кг", step: 0.5, min: 1.0 },
  p: { unit: "шт", step: 1,   min: 6   },
  o: { unit: "шт", step: 1,   min: 1   }
};

const $ = s => document.querySelector(s);
const R = n => n.toLocaleString("ru-RU") + " ₽";

let C = {};
try { C = JSON.parse(localStorage.getItem("cart") || "{}"); } catch (e) {}

let currentFilter = "all";

function getCats(p) { return p[6] || []; }

function getFiltered() {
  if (currentFilter === "all") return P.map((_, i) => i);
  return P.map((p, i) => getCats(p).includes(currentFilter) ? i : -1).filter(i => i >= 0);
}

function card(p, i) {
  const type = p[2];
  const isWeight = type === "k";
  const currentVal = C[i] || 0;
  const portions = isWeight ? (p[4] || 6) : 0;

  const portionsText = isWeight && portions
    ? `<br><small>~${portions} порций в 1 кг</small>` : "";

  let controls = "";
  if (currentVal > 0) {
    controls = `<div class="qt">
      <button class="btn-sm" onclick="chg(${i},-1)">−</button>
      <span class="weight-val">${formatVal(currentVal, type)}</span>
      <button class="btn-sm" onclick="chg(${i},1)">+</button>
    </div>`;
  } else {
    controls = `<button class="btn" style="width:100%;margin-top:10px" onclick="chg(${i},1)">В корзину</button>`;
  }

  let calcHtml = "";
  if (isWeight && currentVal === 0) {
    calcHtml = `<div class="calc-wrap">
      <div class="calc-row">
        <label>Гостей:</label>
        <input type="number" min="1" id="g${i}" placeholder="10" onchange="calcWeight(${i},this.value)">
        <span class="calc-hint-label">подобрать вес</span>
      </div>
      <div class="calc-hint" id="h${i}"></div>
    </div>`;
  }

  return `<article class="card">
    <div class="ph"><img src="img/${i+1}.jpg" alt="${p[0]}" loading="lazy" onerror="this.remove()"></div>
    <button class="cut-btn">Разрез</button>
    <h3>${p[0]}</h3>
    <p>${p[3]}</p>
    <b>${R(p[1])}${type==="k"?" / кг":type==="p"?" / шт":""}</b>
    ${portionsText}${calcHtml}${controls}
  </article>`;
}

function formatVal(v, type) {
  if (type === "k") return v.toFixed(1).replace(".0","") + " кг";
  return v + " шт";
}

function chg(i, d) {
  const type = P[i][2], conf = U[type];
  let val = C[i] || 0;
  if (type === "k") {
    if (val === 0) val = conf.min; else val = val + d * conf.step;
    if (val < conf.min) val = 0;
  } else {
    if (val === 0) val = conf.min; else val = val + d * conf.step;
    if (val < conf.min) val = 0;
  }
  if (val <= 0) delete C[i]; else C[i] = val;
  try { localStorage.setItem("cart", JSON.stringify(C)); } catch (e) {}
  draw();
}

window.calcWeight = function(i, guests) {
  const g = parseInt(guests);
  const ppk = P[i][4] || 6;
  if (!g || g < 1) { $(`#h${i}`).textContent = ""; return; }
  let w = Math.ceil((g / ppk) * 2) / 2;
  if (w < 1) w = 1;
  $(`#h${i}`).textContent = `Рекомендуемый вес: ${w} кг`;
};

function total() {
  return Object.keys(C).reduce((t, i) => {
    const type = P[i][2], price = P[i][1], qty = C[i];
    if (type === "o") return t + price;
    return t + price * qty;
  }, 0);
}

function draw() {
  const filtered = getFiltered();
  $("#grid").innerHTML = filtered.map(i => card(P[i], i)).join("");

  const counts = { all: P.length, berry:0, chocolate:0, nuts:0, classic:0 };
  P.forEach(p => getCats(p).forEach(c => { if (counts[c] !== undefined) counts[c]++; }));
  $("#count-all").textContent       = counts.all;
  $("#count-berry").textContent     = counts.berry;
  $("#count-chocolate").textContent = counts.chocolate;
  $("#count-nuts").textContent      = counts.nuts;
  $("#count-classic").textContent   = counts.classic;

  const ids = Object.keys(C);
  $("#items").innerHTML = ids.map(i => {
    const p = P[i], type = p[2], qty = C[i];
    let itemTotal = 0, label = "";
    if (type === "k")      { itemTotal = p[1]*qty; label = `${qty} кг`; }
    else if (type === "p") { itemTotal = p[1]*qty; label = `${qty} шт`; }
    else                   { itemTotal = p[1];     label = p[5] || "1 шт"; }
    return `<div class="row">
      <div><div style="font-weight:600">${p[0]}</div><small>${label}</small></div>
      <div style="text-align:right">
        <div>${R(itemTotal)}</div>
        <button type="button" style="background:none;border:none;color:#c44;cursor:pointer;padding:0;font-size:12px" onclick="chg(${i},-100)">удалить</button>
      </div>
    </div>`;
  }).join("") || "<p style='text-align:center;color:#999'>Корзина пуста</p>";
  $("#total").textContent = R(total());
  $("#cnt").textContent   = ids.length;
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    draw();
  });
});

$("#dl").onchange = e => {
  $("#addr").hidden  = e.target.value !== "Доставка";
  $("#addr").required = !$("#addr").hidden;
};
$("#f").onsubmit = async e => {
  e.preventDefault();
  const ids = Object.keys(C);
  if (!ids.length) return alert("Добавьте торты в корзину");
  const d = Object.fromEntries(new FormData(e.target));
  d.consent = !!d.consent;
  d.items = ids.map(i => {
    const p = P[i], type = p[2], qty = C[i];
    let cost = 0, desc = "";
    if (type === "k")      { cost = p[1]*qty; desc = `${qty} кг`; }
    else if (type === "p") { cost = p[1]*qty; desc = `${qty} шт`; }
    else                   { cost = p[1];     desc = p[5] || "1 шт"; }
    return { name: p[0], weight_qty: desc, price: cost };
  });
  d.total = total();
  try {
    console.log("Отправка заказа:", d);
    C = {};
    try { localStorage.removeItem("cart"); } catch (x) {}
    e.target.reset(); draw(); $("#cart").close();
    alert("Спасибо! Заказ отправлен, мы свяжемся с вами для подтверждения деталей и фото.");
  } catch (x) {
    alert("Не удалось отправить заказ. Позвоните нам, пожалуйста.");
  }
};

draw();
