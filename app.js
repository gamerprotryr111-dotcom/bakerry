// Каталог: [название, цена, тип, описание, вес(для "o"), категория]
// тип: "k" = на вес (от 1 кг, шаг 500 г), "p" = штуки (от 6), "o" = целый торт
// категории: classic, choco, berry, cream, special
const P = [
  ["Шоколадный сметанник", 1700, "k", "Шоколадный бисквит, сливочно-сметанный крем, глазурь из молочного шоколада", "", "choco"],
  ["Глинтвейн (сезонный)", 1750, "k", "Пряные бисквиты с виноградной пропиткой, крем-чиз, малина и ежевика, брусничная глазурь", "", "berry"],
  ["Маковый лимончело", 1700, "k", "Маковые бисквиты и освежающий лимонный крем-чиз со сливками", "", "cream"],
  ["Рафаэль", 1750, "k", "Бисквиты с миндальной мукой и амаретто, хрустящий слой, крем из белого шоколада, кокосовая стружка", "", "cream"],
  ["Баунтикс", 1650, "k", "Шоколадный бисквит и нежный кокосовый крем", "", "choco"],
  ["Варенька", 1700, "k", "Ванильный бисквит, крем-чиз со сливками и варёной сгущёнкой, орехи (арахис, грецкий)", "", "classic"],
  ["Пломбир", 1650, "k", "Ванильный бисквит, клубничная начинка, крем как подтаявшее мороженое", "", "cream"],
  ["Фисташка малина", 1750, "k", "Бисквит с фисташковой пастой и миндальной мукой, малина и ежевика, крем-чиз. Украшение ягодами +500 ₽", "", "berry"],
  ["Круглое Счастье Фирменный", 1750, "k", "Бисквит с грецкими орехами, крем из белого шоколада и сливок, немного брусники", "", "berry"],
  ["Меренговый рулет", 1400, "o", "Нежный меренговый рулет с прослойкой крем-чиз со сливками и ягодами", "", "special"],
  ["Груша дор блю", 1590, "k", "Шифоновый бисквит, крем с сыром дор блю, кусочки груши, орешки кешью", "", "cream"],
  ["Шоколад-малина", 1700, "k", "Шоколадный бисквит, крем-чиз, прослойка из малины и ежевики. Декор кремом и голубикой, малиной за доплату", "", "berry"],
  ["Капкейки", 180, "p", "Ванильная или шоколадная основа, начинка на выбор: вишня, клубника, ежевика, малина, варёная сгущёнка", "", "special"],
  ["Трюфельный", 1750, "k", "Шоколадный бисквит, крем из шоколада и сливок", "", "choco"],
  ["Прага", 1750, "k", "Шоколадный бисквит с ромовой пропиткой (не алкогольной), шоколадный крем, абрикосовый джем, глазурь", "", "classic"],
  ["Медовик", 1450, "k", "Пропитанные медовые коржи, нежный сливочно-сметанный крем", "", "classic"],
  ["Графские развалины", 1750, "k", "Хрустящее безе, крем на сливочном масле и сгущённом молоке, чернослив и грецкий орех", "", "classic"],
  ["Эстерхази", 2650, "o", "Классический рецепт: миндальные коржи, крем из сливочного масла и сгущённого молока, белый шоколад. 10-12 порций", "1,4 кг", "classic"],
  ["Красный бархат с вишней", 1700, "k", "Коржи с какао, прослойка крем-чиз со сливками, вишня", "", "choco"],
  ["Чизкейк", 1550, "k", "Классический или шоколадный 1550 ₽/кг, черничный 1700 ₽/кг (укажите в комментарии)", "", "special"],
  ["Наполеон", 1200, "o", "Коржи из слоёного теста, прослойка из заварного крема со сливками", "1 кг", "classic"],
  ["Сметанник с брусникой и белым шоколадом", 1700, "k", "Ванильный бисквит, сливочно-сметанный крем, брусника, ганаш из белого шоколада", "", "cream"],
  ["Чёрный лес", 1700, "k", "Шоколадные бисквиты с вишнёвым сиропом, вишнёвое конфи, взбитые сливки", "", "choco"],
  ["Морковный торт", 1700, "k", "Слегка пряные бисквиты с морковью, изюмом и орехами, крем-чиз со сливками", "", "cream"]
];

const CATS = {
  all:     "Все",
  classic: "Классические",
  choco:   "Шоколадные",
  berry:   "Ягодные",
  cream:   "Сливочные / нежные",
  special: "Рулеты, чизкейки, капкейки"
};

// тип -> [подпись цены, единица, шаг, минимум]
const U = {
  k: ["кг", "кг", 0.5, 1],
  p: ["шт", "шт", 1, 6],
  o: ["", "шт", 1, 1]
};

const GRAMS_PER_PORTION = 150;

const $  = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const R  = n => n.toLocaleString("ru-RU") + " ₽";

let C = {};
try { C = JSON.parse(localStorage.getItem("cart") || "{}"); } catch (e) {}

let currentFilter = "all";
let photoData = null;

// ---------- Карточка ----------
function card(p, i) {
  const isKg = p[2] === "k";
  const note = isKg ? "от 1 кг, шаг 500 г"
            : p[2] === "p" ? "от 6 шт."
            : p[4] ? "Вес: " + p[4] : "";
  const weight = isKg ? (C[i] || 1)
               : (p[4] ? parseFloat(p[4].replace(",", ".")) || 1 : 1);
  const portions = Math.max(1, Math.round((weight * 1000) / GRAMS_PER_PORTION));
  const portionsText = isKg
    ? `<span class="portions">≈ ${portions} порц.</span>`
    : "";

  return `<article class="card" data-cat="${p[5] || 'classic'}">
    <div class="ph"><img src="img/${i+1}.jpg" alt="${p[0]}" loading="lazy" onerror="this.remove()"></div>
    <h3>${p[0]}</h3>
    <p>${p[3]}</p>
    <b>${R(p[1])}${U[p[2]][0] ? " / " + U[p[2]][0] : ""}</b>
    <small>${note}</small>
    <div class="card-meta">
      ${isKg ? `
        <div class="weight-picker">
          <button type="button" onclick="chg(${i},-1)">−</button>
          <span class="weight-val">${(C[i] || 1)} кг</span>
          <button type="button" onclick="chg(${i},1)">+</button>
          ${portionsText}
        </div>` : `<div id="q${i}"></div>`}
    </div>
  </article>`;
}

// ---------- Изменение количества/веса ----------
function chg(i, d) {
  const u = U[P[i][2]];
  let q = C[i] || 0;
  q = q ? q + d * u[2] : (d > 0 ? u[3] : 0);
  if (q < u[3]) q = 0;
  if (q) C[i] = q; else delete C[i];
  try { localStorage.setItem("cart", JSON.stringify(C)); } catch (e) {}
  draw();
}

function total() {
  return Object.keys(C).reduce((t, i) => t + P[i][1] * C[i], 0);
}

// ---------- Фильтры ----------
function setFilter(cat) {
  currentFilter = cat;
  $$(".filters button").forEach(b =>
    b.classList.toggle("active", b.dataset.cat === cat)
  );
  $$("#grid .card").forEach(c => {
    c.style.display = (cat === "all" || c.dataset.cat === cat) ? "" : "none";
  });
}

// ---------- Подбор веса по гостям ----------
function calcByGuests() {
  const g = parseInt($("#guests").value, 10) || 0;
  const out = $("#guestsResult");
  if (!out) return;
  if (g < 1) { out.textContent = ""; return; }
  const kg = Math.ceil((g * GRAMS_PER_PORTION) / 500) / 2;
  const portions = Math.round((kg * 1000) / GRAMS_PER_PORTION);
  out.innerHTML = `На ${g} гостей рекомендуем <b>${kg} кг</b> — это примерно ${portions} порций.`;
}

// ---------- Загрузка фото ----------
function handlePhoto(input) {
  const file = input.files[0];
  const preview = $("#photoPreview");
  const status  = $("#photoStatus");
  if (!file) { photoData = null; preview.innerHTML = ""; if (status) status.textContent = ""; return; }
  if (file.size > 5 * 1024 * 1024) {
    alert("Фото слишком большое. Максимум 5 МБ.");
    input.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = e => {
    photoData = e.target.result;
    preview.innerHTML = `<img src="${photoData}" alt="Пример">`;
    if (status) status.textContent = "Фото прикреплено ✓";
  };
  reader.readAsDataURL(file);
}

// ---------- Отрисовка ----------
function draw() {
  // кнопки +/- для "штучных" позиций
  P.forEach((p, i) => {
    const q = $("#q" + i);
    if (!q) return;
    q.innerHTML = C[i]
      ? `<div class="qt"><button onclick="chg(${i},-1)">−</button><span>${C[i]} ${U[p[2]][1]}</span><button onclick="chg(${i},1)">+</button></div>`
      : `<button onclick="chg(${i},1)">В корзину</button>`;
  });

  const ids = Object.keys(C);
  $("#items").innerHTML = ids.map(i => {
    const p = P[i];
    const weight = p[2] === "k" ? C[i] + " кг"
                 : p[2] === "p" ? C[i] + " шт."
                 : (p[4] || "1 шт.");
    const portions = p[2] === "k"
      ? ` · ≈ ${Math.round((C[i] * 1000) / GRAMS_PER_PORTION)} порц.`
      : "";
    return `<div class="row">
      <span>${p[0]}${p[4] && p[2]==="o" ? " (" + p[4] + ")" : ""}<br>
        <small>${weight}${portions}</small></span>
      <b>${R(p[1] * (C[i] || 1))}</b>
      <button type="button" onclick="chg(${i},-1)">−</button>
      <button type="button" onclick="chg(${i},1)">+</button>
    </div>`;
  }).join("") || "<p>Корзина пуста</p>";

  $("#total").textContent = R(total());
  $("#cnt").textContent = ids.length;
}

// ---------- Инициализация ----------
function init() {
  // фильтры
  const filtersEl = $("#filters");
  if (filtersEl) {
    filtersEl.innerHTML = Object.entries(CATS).map(([k, v]) =>
      `<button type="button" data-cat="${k}" class="${k==='all'?'active':''}">${v}</button>`
    ).join("");
    filtersEl.addEventListener("click", e => {
      if (e.target.dataset.cat) setFilter(e.target.dataset.cat);
    });
  }

  // сетка
  $("#grid").innerHTML = P.map(card).join("");

  // доставка
  const dl = $("#dl");
  if (dl) {
    dl.onchange = e => {
      $("#addr").hidden = e.target.value !== "Доставка";
      $("#addr").required = !$("#addr").hidden;
    };
  }

  // гости
  const guests = $("#guests");
  if (guests) guests.addEventListener("input", calcByGuests);

  // фото
  const photo = $("#photo");
  if (photo) photo.addEventListener("change", e => handlePhoto(e.target));

  // отправка формы
  const form = $("#f");
  if (form) {
    form.onsubmit = async e => {
      e.preventDefault();
      const ids = Object.keys(C);
      if (!ids.length) return alert("Добавьте торты в корзину");
      const d = Object.fromEntries(new FormData(e.target));
      d.consent = !!d.consent;
      d.items = ids.map(i => ({
        n: P[i][0] + (P[i][4] && P[i][2]==="o" ? " (" + P[i][4] + ")" : ""),
        q: (P[i][2]==="k" ? C[i] + " кг" : C[i] + " " + U[P[i][2]][1]),
        s: P[i][1] * (C[i] || 1)
      }));
      d.total = total();
      if (photoData) d.photo = photoData;

      try {
        const r = await fetch("order.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(d)
        });
        if (!r.ok) throw 0;
        C = {};
        try { localStorage.removeItem("cart"); } catch (x) {}
        photoData = null;
        e.target.reset();
        const pp = $("#photoPreview"); if (pp) pp.innerHTML = "";
        const ps = $("#photoStatus");  if (ps) ps.textContent = "";
        const gr = $("#guestsResult"); if (gr) gr.textContent = "";
        draw();
        $("#cart").close();
        alert("Спасибо! Заказ отправлен, мы свяжемся с вами для подтверждения.");
      } catch (x) {
        alert("Не удалось отправить заказ. Позвоните нам, пожалуйста.");
      }
    };
  }

  draw();
}

document.addEventListener("DOMContentLoaded", init);
