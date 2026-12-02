// Каталог: [название, цена за 1кг, тип, описание, порций_на_1кг, вес_фикс]
// тип: "k" = на вес (от 1 кг, шаг 500 г), "p" = штуки (от 6), "o" = целый торт
const P = [
["Шоколадный сметанник",1700,"k","Шоколадный бисквит, сливочно-сметанный крем, глазурь из молочного шоколада", 6],
["Глинтвейн (сезонный)",1750,"k","Пряные бисквиты с виноградной пропиткой, крем-чиз, малина и ежевика, брусничная глазурь", 6],
["Маковый лимончело",1700,"k","Маковые бисквиты и освежающий лимонный крем-чиз со сливками", 6],
["Рафаэль",1750,"k","Бисквиты с миндальной мукой и амаретто, хрустящий слой, крем из белого шоколада, кокосовая стружка", 6],
["Баунтикс",1650,"k","Шоколадный бисквит и нежный кокосовый крем", 6],
["Варенька",1700,"k","Ванильный бисквит, крем-чиз со сливками и варёной сгущёнкой, орехи (арахис, грецкий)", 6],
["Пломбир",1650,"k","Ванильный бисквит, клубничная начинка, крем как подтаявшее мороженое", 6],
["Фисташка малина",1750,"k","Бисквит с фисташковой пастой и миндальной мукой, малина и ежевика, крем-чиз. Украшение ягодами +500 ₽", 6],
["Круглое Счастье Фирменный",1750,"k","Бисквит с грецкими орехами, крем из белого шоколада и сливок, немного брусники", 6],
["Меренговый рулет",1400,"o","Нежный меренговый рулет с прослойкой крем-чиз со сливками и ягодами", 0, "1 шт"],
["Груша дор блю",1590,"k","Шифоновый бисквит, крем с сыром дор блю, кусочки груши, орешки кешью", 6],
["Шоколад-малина",1700,"k","Шоколадный бисквит, крем-чиз, прослойка из малины и ежевики. Декор кремом и голубикой, малиной за доплату", 6],
["Капкейки",180,"p","Ванильная или шоколадная основа, начинка на выбор: вишня, клубника, ежевика, малина, варёная сгущёнка", 0],
["Трюфельный",1750,"k","Шоколадный бисквит, крем из шоколада и сливок", 6],
["Прага",1750,"k","Шоколадный бисквит с ромовой пропиткой (не алкогольной), шоколадный крем, абрикосовый джем, глазурь", 6],
["Медовик",1450,"k","Пропитанные медовые коржи, нежный сливочно-сметанный крем", 7],
["Графские развалины",1750,"k","Хрустящее безе, крем на сливочном масле и сгущённом молоке, чернослив и грецкий орех", 6],
["Эстерхази",2650,"o","Классический рецепт: миндальные коржи, крем из сливочного масла и сгущённого молока, белый шоколад. 10-12 порций", 0, "1.4 кг"],
["Красный бархат с вишней",1700,"k","Коржи с какао, прослойка крем-чиз со сливками, вишня", 6],
["Чизкейк",1550,"k","Классический или шоколадный 1550 ₽/кг, черничный 1700 ₽/кг (укажите в комментарии)", 6],
["Наполеон",1200,"o","Коржи из слоёного теста, прослойка из заварного крема со сливками", 0, "1 кг"],
["Сметанник с брусникой и белым шоколадом",1700,"k","Ванильный бисквит, сливочно-сметанный крем, брусника, ганаш из белого шоколада", 6],
["Чёрный лес",1700,"k","Шоколадные бисквиты с вишнёвым сиропом, вишнёвое конфи, взбитые сливки", 6],
["Морковный торт",1700,"k","Слегка пряные бисквиты с морковью, изюмом и орехами, крем-чиз со сливками", 6]
];

// Настройки единиц измерения
// k: вес (кг), p: штуки, o: фиксированный
const U = {
    k: { unit: "кг", step: 0.5, min: 1.0 },
    p: { unit: "шт", step: 1, min: 6 },
    o: { unit: "шт", step: 1, min: 1 }
};

const $ = s => document.querySelector(s);
const R = n => n.toLocaleString("ru-RU") + " ₽";

// Хранение корзины: { index: weight/qty }
let C = {};
try { C = JSON.parse(localStorage.getItem("cart") || "{}"); } catch (e) {}

// Генерация карточки товара
function card(p, i) {
  const type = p[2];
  const isWeight = type === "k";
  const currentVal = C[i] || 0;
  
  // Текст о порциях
  const portionsText = isWeight && p[4] ? `<br><small style="color:#888">~${p[4]} порций в 1 кг</small>` : "";
  
  // Кнопки управления
  let controls = "";
  if (currentVal > 0) {
      controls = `
      <div class="weight-ctrl">
        <button class="btn-sm" onclick="chg(${i}, -1)">−</button>
        <span class="weight-val">${formatVal(currentVal, type)}</span>
        <button class="btn-sm" onclick="chg(${i}, 1)">+</button>
      </div>`;
  } else {
      controls = `<button class="btn" style="width:100%; margin-top:10px" onclick="chg(${i}, 1)">В корзину</button>`;
  }

  // Калькулятор гостей (только для весовых тортов)
  let calcHtml = "";
  if (isWeight && currentVal === 0) {
      calcHtml = `
      <div class="calc-wrap">
        <div class="calc-row">
            <label>Гостей:</label>
            <input type="number" min="1" id="g${i}" placeholder="10" onchange="calcWeight(${i}, this.value)">
            <span style="font-size:12px; color:#999">подобрать вес</span>
        </div>
        <div class="calc-hint" id="h${i}"></div>
      </div>`;
  }

  return `<article class="card">
    <div class="ph"><img src="img/${i+1}.jpg" alt="${p[0]}" loading="lazy" onerror="this.remove()"></div>
    <h3>${p[0]}</h3>
    <p>${p[3]}</p>
    <b>${R(p[1])}${type === 'k' ? " / кг" : (type === 'p' ? " / шт" : "")}</b>
    ${portionsText}
    ${calcHtml}
    ${controls}
  </article>`;
}

// Форматирование значения (1.5 кг, 6 шт)
function formatVal(v, type) {
    if (type === 'k') return v.toFixed(1).replace('.0', '') + " кг";
    if (type === 'p') return v + " шт";
    return v + " шт";
}

// Изменение количества/веса
function chg(i, d) {
  const type = P[i][2];
  const conf = U[type];
  let val = C[i] || 0;
  
  if (type === 'k') {
      // Для веса: если 0, ставим мин (1.0), иначе шаг 0.5
      if (val === 0) val = conf.min;
      else val = val + (d * conf.step);
      
      if (val < conf.min) val = 0; // Удалить если меньше минимума
  } else {
      // Для штук
      if (val === 0) val = conf.min;
      else val = val + (d * conf.step);
      
      if (val < conf.min) val = 0;
  }

  if (val <= 0) delete C[i];
  else C[i] = val;
  
  try { localStorage.setItem("cart", JSON.stringify(C)); } catch (e) {}
  draw();
}

// Калькулятор веса по гостям
window.calcWeight = function(i, guests) {
    const g = parseInt(guests);
    const portionsPerKg = P[i][4] || 6; //默认 6 порций на кг
    if (!g || g < 1) {
        $(`#h${i}`).textContent = "";
        return;
    }
    
    // Расчет: Гости / Порций в кг = Нужный вес
    let neededWeight = g / portionsPerKg;
    // Округляем до шага 0.5 в большую сторону
    neededWeight = Math.ceil(neededWeight * 2) / 2;
    if (neededWeight < 1) neededWeight = 1;
    
    $(`#h${i}`).textContent = `Рекомендуемый вес: ${neededWeight} кг`;
    
    // Автодобавление в корзину при расчете (опционально, сейчас просто совет)
    // chg(i, 0); // Можно раскомментировать, если нужно сразу ставить вес
};

// Подсчет итоговой суммы
function total() { 
    return Object.keys(C).reduce((t, i) => {
        const type = P[i][2];
        const price = P[i][1];
        const qty = C[i];
        
        if (type === 'k') return t + (price * qty); // Цена за кг * вес
        if (type === 'p') return t + (price * qty); // Цена за шт * кол-во
        if (type === 'o') return t + price; // Фикс цена
        return t;
    }, 0); 
}

// Отрисовка интерфейса
function draw() {
  // 1. Отрисовка карточек товаров
  $("#grid").innerHTML = P.map(card).join("");

  // 2. Отрисовка корзины (в модальном окне)
  const ids = Object.keys(C);
  $("#items").innerHTML = ids.map(i => {
      const p = P[i];
      const type = p[2];
      const qty = C[i];
      let itemTotal = 0;
      let label = "";

      if (type === 'k') {
          itemTotal = p[1] * qty;
          label = `${qty} кг`;
      } else if (type === 'p') {
          itemTotal = p[1] * qty;
          label = `${qty} шт`;
      } else {
          itemTotal = p[1];
          label = p[4] || "1 шт";
      }

      return `<div class="row">
        <div>
            <div style="font-weight:600">${p[0]}</div>
            <small>${label}</small>
        </div>
        <div style="text-align:right">
            <div>${R(itemTotal)}</div>
            <button type="button" style="background:none;border:none;color:red;cursor:pointer;padding:0;font-size:12px" onclick="chg(${i},-100)">удалить</button>
        </div>
      </div>`;
  }).join("") || "<p style='text-align:center;color:#999'>Корзина пуста</p>";
  
  $("#total").textContent = R(total());
  $("#cnt").textContent = ids.length;
}

// Логика формы
$("#dl").onchange = e => { 
    $("#addr").hidden = e.target.value != "Доставка"; 
    $("#addr").required = !$("#addr").hidden; 
};

$("#f").onsubmit = async e => {
  e.preventDefault();
  const ids = Object.keys(C);
  if (!ids.length) return alert("Добавьте торты в корзину");
  
  const d = Object.fromEntries(new FormData(e.target));
  d.consent = !!d.consent;
  
  // Формирование списка товаров для отправки
  d.items = ids.map(i => {
      const p = P[i];
      const type = p[2];
      const qty = C[i];
      let cost = 0;
      let desc = "";
      
      if (type === 'k') {
          cost = p[1] * qty;
          desc = `${qty} кг`;
      } else if (type === 'p') {
          cost = p[1] * qty;
          desc = `${qty} шт`;
      } else {
          cost = p[1];
          desc = p[4] || "1 шт";
      }
      
      return { name: p[0], weight_qty: desc, price: cost };
  });
  
  d.total = total();
  
  // Обработка фото (для демо просто сохраняем имя файла, в реальном проекте нужна отправка FormData)
  const photoInput = $("#photo-input");
  if (photoInput.files && photoInput.files[0]) {
      d.photoName = photoInput.files[0].name;
      // Здесь можно добавить код для чтения файла в Base64, если нужно отправлять JSON
      // const reader = new FileReader(); ...
  }

  try {
    // Имитация отправки
    console.log("Отправка заказа:", d);
    
    // const r = await fetch("order.php", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(d)});
    // if (!r.ok) throw 0;
    
    // Очистка после "успешной" отправки
    C = {}; 
    try { localStorage.removeItem("cart"); } catch (x) {}
    e.target.reset(); 
    draw(); 
    $("#cart").close();
    alert("Спасибо! Заказ отправлен, мы свяжемся с вами для подтверждения деталей и фото.");
  } catch (x) {
    alert("Не удалось отправить заказ. Позвоните нам, пожалуйста.");
  }
};

// Инициализация
draw();
