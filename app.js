// Каталог: [название, цена, тип, описание, порции/0, вес_фикс/категории, категории]
// тип: "k" = на вес (от 1 кг, шаг 500 г), "p" = штуки (от 6), "o" = целый торт
const P = [
  [ "Шоколадный сметанник", 1700, "k", "Шоколадный бисквит, сливочно-сметанный крем, глазурь из молочного шоколада", 6, ["chocolate","classic"] ],
  [ "Глинтвейн (сезонный)", 1750, "k", "Пряные бисквиты с виноградной пропиткой, крем-чиз, малина и ежевика, брусничная глазурь", 6, ["berry"] ],
  [ "Маковый лимончело", 1700, "k", "Маковые бисквиты и освежающий лимонный крем-чиз со сливками", 6, ["classic"] ],
  [ "Рафаэль", 1750, "k", "Бисквиты с миндальной мукой и амаретто, хрустящий слой, крем из белого шоколада, кокосовая стружка", 6, ["nuts"] ],
  [ "Баунтикс", 1650, "k", "Шоколадный бисквит и нежный кокосовый крем", 6, ["chocolate"] ],
  [ "Варенька", 1700, "k", "Ванильный бисквит, крем-чиз со сливками и варёной сгущёнкой, орехи (арахис, грецкий)", 6, ["nuts"] ],
  [ "Пломбир", 1650, "k", "Ванильный бисквит, клубничная начинка, крем как подтаявшее мороженое", 6, ["berry"] ],
  [ "Фисташка-малина", 1750, "k", "Бисквит с фисташковой пастой и миндальной мукой, малина и ежевика, крем-чиз. Украшение ягодами +500 ₽", 6, ["berry","nuts"] ],
  [ "Фирменный «Круглое счастье»", 1750, "k", "Бисквит с грецкими орехами, крем из белого шоколада и сливок, немного брусники", 6, ["berry","nuts"] ],
  [ "Меренговый рулет", 1400, "o", "Нежный меренговый рулет с прослойкой крем-чиз со сливками и ягодами", 0, "1 шт", ["berry"] ],
  [ "Груша дор блю", 1590, "k", "Шифоновый бисквит, крем с сыром дор блю, кусочки груши, орешки кешью", 6, ["nuts"] ],
  [ "Шоколад-малина", 1700, "k", "Шоколадный бисквит, крем-чиз, прослойка из малины и ежевики. Декор кремом и голубикой, малиной за доплату", 6, ["chocolate","berry"] ],
  [ "Капкейки", 180, "p", "Ванильная или шоколадная основа, начинка на выбор: вишня, клубника, ежевика, малина, варёная сгущёнка", 0, ["berry"] ],
  [ "Трюфельный", 1750, "k", "Шоколадный бисквит, крем из шоколада и сливок", 6, ["chocolate"] ],
  [ "Прага", 1750, "k", "Шоколадный бисквит с ромовой пропиткой (не алкогольной), шоколадный крем, абрикосовый джем, глазурь", 6, ["chocolate","classic"] ],
  [ "Медовик", 1450, "k", "Пропитанные медовые коржи, нежный сливочно-сметанный крем", 7, ["classic"] ],
  [ "Графские развалины", 1750, "k", "Хрустящее безе, крем на сливочном масле и сгущённом молоке, чернослив и грецкий орех", 6, ["nuts","classic"] ],
  [ "Эстерхази", 2650, "o", "Классический рецепт: миндальные коржи, крем из сливочного масла и сгущённого молока, белый шоколад. 10-12 порций", 0, "1.4 кг", ["nuts","classic"] ],
  [ "Красный бархат с вишней", 1700, "k", "Коржи с какао, прослойка крем-чиз со сливками, вишня", 6, ["chocolate","berry"] ],
  [ "Чизкейк", 1550, "k", "Классический или шоколадный 1550 ₽/кг, черничный 1700 ₽/кг (укажите в комментарии)", 6, ["berry","chocolate"] ],
  [ "Наполеон", 1200, "o", "Коржи из слоёного теста, прослойка из заварного крема со сливками", 0, "1 кг", ["classic"] ],
  [ "Сметанник с брусникой", 1700, "k", "Ванильный бисквит, сливочно-сметанный крем, брусника, ганаш из белого шоколада", 6, ["berry"] ],
  [ "Чёрный лес", 1700, "k", "Шоколадные бисквиты с вишнёвым сиропом, вишнёвое конфи, взбитые сливки", 6, ["chocolate","berry","classic"] ],
  [ "Морковный торт", 1700, "k", "Слегка пряные бисквиты с морковью, изюмом и орехами, крем-чиз со сливками", 6, ["nuts"] ]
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

// Доступ к полям с учётом разной структуры для типов k/p/o
function getPortions(p)   { return p[2] === "k" ? (p[4] || 6) : 0; }
function getFixedWeight(p){ return p[2] === "o" ? (p[5] || "1 шт") : null; }
function getCats(p)       { return p[2] === "o" ? (p[6] || []) : (p[5] || []); }

function getFiltered() {
  if (currentFilter === "all") return P.map((_, i) => i);
  return P.map((p, i) => getCats(p).includes(currentFilter) ? i : -1).filter(i => i >= 0);
}

function card(p, i) {
  const type = p[2];
  const isWeight = type === "k";
  const currentVal = C[i] || 0;
  const portions = getPortions(p);

  const portionsText = isWeight && portions
    ? `<br><small style="color:#888">~${portions} порций в 1 кг</small>` : "";

  let controls = "";
  if (currentVal > 0) {
    controls = `<div class="weight-ctrl">
      <button class="btn-sm" onclick="chg(${i},-1)">−</button>
      <span class="weight-val">${formatVal(currentVal,type)}</span>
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
        <span style="font-size:12px;color:#999">подобрать вес</span>
      </div>
      <div class="calc-hint" id="h${i}"></div>
    </div>`;
  }

  return `<article class="card">
    <div class="ph"><img src="img/${i+1}.jpg" alt="${p[0]}" loading="lazy" onerror="this.remove()"></div>
    <h3>${p[0]}</h3>
    <p>${p[3]}</p>
    <b>${R(p[1])}${type==="k"?" / кг":type==="p"?" / шт":""}</b>
    ${portionsText}${calcHtml}${controls}
  </article>`;
}

function customCard() {
  return `<article class="card custom-card">
    <div class="ph custom-ph">
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
        <path d="M3 17h18M3 12h18M3 7h18"/>
        <path d="M7 3v4M12 3v4M17 3v4"/>
      </svg>
    </div>
    <h3>Свой вариант</h3>
    <p>Пришлите фото торта, который понравился, и напишите, какую начинку хотите.</p>
    <a href="https://vk.ru/ks_bakery" class="custom-link" target="_blank" rel="noopener">Заказать торт →</a>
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
  const ppk = getPortions(P[i]) || 6;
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
  $("#grid").innerHTML = filtered.map(i => card(P[i], i)).join("") + customCard();

  // Счётчики фильтров
  const counts = { all: P.length, berry:0, chocolate:0, nuts:0, classic:0 };
  P.forEach(p => getCats(p).forEach(c => { if (counts[c] !== undefined) counts[c]++; }));
  $("#count-all").textContent      = counts.all;
  $("#count-berry").textContent    = counts.berry;
  $("#count-chocolate").textContent= counts.chocolate;
  $("#count-nuts").textContent     = counts.nuts;
  $("#count-classic").textContent  = counts.classic;

  // Корзина
  const ids = Object.keys(C);
  $("#items").innerHTML = ids.map(i => {
    const p = P[i], type = p[2], qty = C[i];
    let itemTotal = 0, label = "";
    if (type === "k")      { itemTotal = p[1]*qty; label = `${qty} кг`; }
    else if (type === "p") { itemTotal = p[1]*qty; label = `${qty} шт`; }
    else                   { itemTotal = p[1];     label = getFixedWeight(p) || "1 шт"; }
    return `<div class="row">
      <div><div style="font-weight:600">${p[0]}</div><small>${label}</small></div>
      <div style="text-align:right">
        <div>${R(itemTotal)}</div>
        <button type="button" style="background:none;border:none;color:red;cursor:pointer;padding:0;font-size:12px" onclick="chg(${i},-100)">удалить</button>
      </div>
    </div>`;
  }).join("") || "<p style='text-align:center;color:#999'>Корзина пуста</p>";
  $("#total").textContent = R(total());
  $("#cnt").textContent   = ids.length;
}

// Обработчики фильтров
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    draw();
  });
});

// Форма заказа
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
    else                   { cost = p[1];     desc = getFixedWeight(p) || "1 шт"; }
    return { name: p[0], weight_qty: desc, price: cost };
  });
  d.total = total();
  const photoInput = $("#photo-input");
  if (photoInput.files && photoInput.files[0]) d.photoName = photoInput.files[0].name;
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
