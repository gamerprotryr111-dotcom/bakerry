// Пироги: [название, цена_1000г, цена_1500г]
const PIES = [
  ["Ветчина и сыр", 950, 1425],
  ["Курица и грибы", 950, 1425],
  ["Мясо и рис/картофель", 950, 1425],
];

const $ = s => document.querySelector(s);
const R = n => n.toLocaleString("ru-RU") + " ₽";

let C = {};
try { C = JSON.parse(localStorage.getItem("cart_pies") || "{}"); } catch (e) {}

function card(p, i) {
  const added1 = C[i+"_1"] ? "added" : "";
  const added2 = C[i+"_2"] ? "added" : "";
  return `<div class="pie-card">
    <h3>${p[0]}</h3>
    <div class="pie-options">
      <button class="pie-opt ${added1}" onclick="chg(${i},1,1000,${p[1]})">
        <b>${R(p[1])}</b><small>1000 г</small>
      </button>
      <button class="pie-opt ${added2}" onclick="chg(${i},2,1500,${p[2]})">
        <b>${R(p[2])}</b><small>1500 г</small>
      </button>
    </div>
  </div>`;
}

function chg(i, w, grams, price) {
  const key = i + "_" + w;
  if (C[key]) delete C[key]; else C[key] = { grams, price, name: PIES[i][0] };
  try { localStorage.setItem("cart_pies", JSON.stringify(C)); } catch (e) {}
  draw();
}

function total() {
  return Object.values(C).reduce((t, v) => t + v.price, 0);
}

function draw() {
  $("#grid").innerHTML = PIES.map(card).join("");
  const keys = Object.keys(C);
  $("#items").innerHTML = keys.map(k => {
    const v = C[k];
    return `<div class="row">
      <span>${v.name}<br><small>${v.grams} г</small></span>
      <b>${R(v.price)}</b>
      <button type="button" onclick="removeItem('${k}')">✕</button>
    </div>`;
  }).join("") || "<p>Корзина пуста</p>";
  $("#total").textContent = R(total());
  $("#cnt").textContent = keys.length;
}

function removeItem(k) {
  delete C[k];
  try { localStorage.setItem("cart_pies", JSON.stringify(C)); } catch (e) {}
  draw();
}

$("#dl").onchange = e => { $("#addr-l").hidden = e.target.value !== "Доставка"; $("#addr").required = !$("#addr-l").hidden; };

$("#f").onsubmit = async e => {
  e.preventDefault();
  const keys = Object.keys(C);
  if (!keys.length) return alert("Добавьте пироги в корзину");
  const d = Object.fromEntries(new FormData(e.target));
  d.consent = !!d.consent;
  d.items = keys.map(k => ({ n: C[k].name, q: C[k].grams + " г", s: C[k].price }));
  d.total = total();
  try {
    const r = await fetch("order.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
    if (!r.ok) throw 0;
    C = {}; try { localStorage.removeItem("cart_pies"); } catch (x) {}
    e.target.reset(); draw(); $("#cart").close();
    alert("Спасибо! Заказ отправлен, мы свяжемся с вами для подтверждения.");
  } catch (x) {
    alert("Не удалось отправить заказ. Позвоните нам, пожалуйста.");
  }
};

draw();
