// Paste your deployed Google Apps Script Web App URL below:
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwb8hAJSALopx7jNkzXboqpFEtw2ucdsC8GX-HLHvIHwRMy0wYXtUO0sG9svgb-DonK/exec";

const P = ['S 8"', 'M 10"', 'L 14"', 'XL 17"'];
const EXTRA_TOPPING_PRICES = [100, 150, 250, 350];
const MAX_ITEM_QTY = 50;

const FALLBACK_IMG = "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80";

const IMG = {
    // Pizzas & Special Pizzas (verified pizza photos only)
    pizzaClassic: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80",
    pizzaFajita: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80",
    pizzaCheese: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80",
    pizzaVeggie: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=700&q=80",
    pizzaSpecial: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=700&q=80",
    pizzaMalai: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?auto=format&fit=crop&w=700&q=80",
    pizzaPeri: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=80",
    pizzaCrust: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=700&q=80",
    pizzaKabab: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=80",
    pizzaLasagna: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80",
    pizzaMughlai: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80",
    pizzaCrown: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80",
    pizzaGreen: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?auto=format&fit=crop&w=700&q=80",
    pizzaHawaiian: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=700&q=80",

    // Deals
    deal1: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=700&q=80",
    deal2: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80",
    deal3: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=700&q=80",
    deal4: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=80",
    deal5: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80",
    deal6: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",
    deal7: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80",
    deal8: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80",
    deal9: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=700&q=80",

    // Burgers
    burgerZinger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",
    burgerCheese: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80",
    burgerTower: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=700&q=80",
    burgerPatty: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=700&q=80",
    burgerChapli: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=700&q=80",
    burgerDouble: "https://images.unsplash.com/photo-1553979455-da2b3152e101?auto=format&fit=crop&w=700&q=80",
    burgerTikka: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=700&q=80",

    // Shawarma & Pratha
    shawarmaClassic: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=80",
    shawarmaMalai: "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=700&q=80",
    shawarmaCheese: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=700&q=80",
    shawarmaZinger: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
    shawarmaPlatter: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80",
    prathaChicken: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",
    prathaCheese: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80",
    prathaZinger: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=700&q=80",
    prathaBbq: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=80",
    rollCrispy: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=80",

    // Sandwiches
    sandPeri: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80",
    sandCheese: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=700&q=80",
    sandTikka: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=700&q=80",
    sandClub: "https://images.unsplash.com/photo-1481070555826-79f0542e8248?auto=format&fit=crop&w=700&q=80",

    // Fried Chicken
    wingsHot: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=700&q=80",
    nuggets: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80",
    hotShot: "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=700&q=80",
    wingsBbq: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=700&q=80",
    tenderPops: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=700&q=80",

    // Pasta
    pastaCheese: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=80",
    pastaAlfredo: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=700&q=80",
    pastaCrunchy: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=80",

    // Fries
    friesReg: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80",
    friesMed: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=700&q=80",
    friesFam: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=700&q=80",
    friesLoaded: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=700&q=80",

    // Desserts
    dessertBrownie: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80",
    dessertLava: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=700&q=80"
};

const MENU = [
    {
        t: "Pizzas",
        icon: "🍕",
        sz: P,
        extraTopping: true,
        note: "Extra topping: S Rs 100 • M Rs 150 • L Rs 250 • XL Rs 350",
        i: [
            ["Special Tikka", [550, 1000, 1500, 2150], "Spicy chicken tikka chunks, onions, capsicum & mozzarella cheese.", "Popular", IMG.pizzaClassic],
            ["Max Chicken Fajita", [550, 1000, 1500, 2150], "Marinated fajita chicken, bell peppers, olives & rich cheese.", null, IMG.pizzaFajita],
            ["Cheese Lover", [500, 950, 1400, 2000], "Loaded with double mozzarella & cheddar cheese on signature sauce.", null, IMG.pizzaCheese],
            ["Veggie Lover", [550, 950, 1400, 2000], "Fresh mushrooms, sweet corn, olives, onions, tomatoes & cheese.", null, IMG.pizzaVeggie]
        ]
    },
    {
        t: "Special Pizzas",
        icon: "👑",
        sz: P,
        extraTopping: true,
        note: "Signature RFC recipes • Extra topping: S Rs 100, M Rs 150, L Rs 250, XL Rs 350",
        i: [
            ["Special RFC", [650, 1300, 1750, 2350], "House special loaded pizza with secret RFC sauces & premium toppings.", "Must Try", IMG.pizzaSpecial],
            ["Malai Boti Pizza", [650, 1300, 1750, 2350], "Creamy malai boti chicken pieces, mild spices & melted cheese.", null, IMG.pizzaMalai],
            ["Peri Peri Pizza", [650, 1300, 1750, 2350], "Fiery peri-peri chicken, jalapenos, onions & tangy peri drizzle.", null, IMG.pizzaPeri],
            ["Cheese Crust", [650, 1300, 1750, 2350], "Golden crust stuffed with molten cheese & loaded chicken toppings.", null, IMG.pizzaCrust],
            ["Kabab Crust", [700, 1350, 1850, 2450], "Seekh kabab stuffed crust topped with spicy chicken & cheese.", "Best Seller", IMG.pizzaKabab],
            ["Lasagna Pizza", [700, 1350, 1850, 2450], "Rich creamy lasagna style layers, minced chicken & herbs.", null, IMG.pizzaLasagna],
            ["Mughlai Pizza", [700, 1350, 1850, 2450], "Royal Mughlai flavors with creamy sauce, chicken & aromatic spices.", null, IMG.pizzaMughlai],
            ["Special Crown Crust", [700, 1350, 1850, 2450], "Crown-shaped stuffed edges packed with kabab, cheese & sauces.", "Chef Special", IMG.pizzaCrown],
            ["Green Crust", [700, 1350, 1850, 2450], "Herb-infused green crust with spicy chicken & creamy topping.", null, IMG.pizzaGreen],
            ["Hawaiian Pizza", [700, 1350, 1850, 2450], "Sweet & savory combination with tender chicken, pineapple & cheese.", null, IMG.pizzaHawaiian]
        ]
    },
    {
        t: "Deals",
        icon: "🔥",
        note: "Value combos for solo cravings & family gatherings",
        i: [
            ["Deal 1", 970, "Zinger burger, regular fries, 5 hot wings, half liter drink", "Hot Deal", IMG.deal1],
            ["Deal 2", 990, "Zinger burger, small pizza, 345 ml drink", null, IMG.deal2],
            ["Deal 3", 1670, "Medium pizza, 10 hot wings, half liter drink", null, IMG.deal3],
            ["Deal 4", 1020, "Crispy wrap, 5 BBQ wings, half liter drink", null, IMG.deal4],
            ["Deal 5", 2670, "Large pizza, 5 hot wings, 5 nuggets, cheese sandwich, 1.5 liter drink", "Family", IMG.deal5],
            ["Deal 6", 3080, "3 zinger burgers, 3 pratha rolls, 15 hot wings, 1.5 liter drink", null, IMG.deal6],
            ["Deal 7", 2700, "2 small pizzas, 2 zinger burgers, 10 hot wings, 2 liter drink", null, IMG.deal7],
            ["Deal 8", 5400, "2 large pizzas, 4 zinger burgers, 10 nuggets, 2 liter drink", "Mega Feast", IMG.deal8],
            ["Deal 9", 3550, "Large Special RFC pizza, small Kabab Crust pizza, 10 hot wings, 5 nuggets, 2 liter drink", null, IMG.deal9]
        ]
    },
    {
        t: "Burgers",
        icon: "🍔",
        i: [
            ["Zinger Burger", 400, "Crispy fried thigh fillet, iceberg lettuce & signature mayo in sesame bun.", "Popular", IMG.burgerZinger],
            ["Zinger Cheese Burger", 450, "Crunchy zinger fillet topped with a slice of melted cheddar cheese.", null, IMG.burgerCheese],
            ["Tower Burger", 700, "Double-decker crispy fillet, hash brown, cheese & special sauce.", "Heavy", IMG.burgerTower],
            ["Chicken Patty Burger", 350, "Tender golden chicken patty with fresh salad & creamy dressing.", null, IMG.burgerPatty],
            ["Chapli Burger", 350, "Spiced desi chapli patty, onions, tomatoes & mint chutney sauce.", null, IMG.burgerChapli],
            ["Double Masti Burger", 700, "Two juicy fillets, double cheese & smoky RFC burger sauce.", null, IMG.burgerDouble],
            ["Tikka Burger", 300, "Smoky BBQ tikka flavored chicken patty in a soft toasted bun.", null, IMG.burgerTikka]
        ]
    },
    {
        t: "Shawarma & Pratha",
        icon: "🌯",
        i: [
            ["Chicken Shawarma", 230, "Juicy shredded chicken, garlic mayo, pickles & salad in pita bread.", null, IMG.shawarmaClassic],
            ["Malai Boti Shawarma", 250, "Creamy malai boti chunks wrapped in soft pita with special sauce.", null, IMG.shawarmaMalai],
            ["Cheese Shawarma", 260, "Classic chicken shawarma loaded with melted cheese inside.", null, IMG.shawarmaCheese],
            ["Zinger Shawarma", 350, "Crispy zinger strips rolled in warm pita with garlic sauce.", "Popular", IMG.shawarmaZinger],
            ["Platter Shawarma", 500, "Open-plate shawarma served with extra chicken, pita, fries & dips.", null, IMG.shawarmaPlatter],
            ["Chicken Pratha", 270, "Flaky golden paratha rolled with spicy chicken & chutney mayo.", null, IMG.prathaChicken],
            ["Cheese Pratha", 320, "Crispy paratha stuffed with spiced chicken & oozing cheese.", null, IMG.prathaCheese],
            ["Zinger Pratha", 350, "Crunchy zinger chicken wrapped inside a hot flaky paratha.", null, IMG.prathaZinger],
            ["BBQ Pratha", 290, "Smoky BBQ chicken boti rolled in fresh crispy paratha.", null, IMG.prathaBbq],
            ["Crispy & Crunchy Roll", 600, "Extra-loaded crispy roll packed with chicken, cheese & sauces.", null, IMG.rollCrispy]
        ]
    },
    {
        t: "Sandwiches",
        icon: "🥪",
        i: [
            ["Peri Peri Sandwich", 400, "Grilled triple-layer sandwich with spicy peri-peri chicken & cheese.", null, IMG.sandPeri],
            ["Cheese Sandwich", 400, "Toasted bread loaded with melted cheese, chicken & creamy spread.", null, IMG.sandCheese],
            ["Tikka Sandwich", 400, "Smoky chicken tikka filling with fresh veggies & club sauce.", null, IMG.sandTikka],
            ["Club Sandwich", 500, "Classic 3-tier club sandwich served with chicken, egg, cheese & fries.", "Popular", IMG.sandClub]
        ]
    },
    {
        t: "Fried Chicken",
        icon: "🍗",
        i: [
            ["Hot Wings (5 pcs)", 300, "Crispy golden spicy wings fried to perfection.", null, IMG.wingsHot],
            ["Nuggets (5 pcs)", 300, "Tender bite-sized chicken nuggets with crunchy coating.", null, IMG.nuggets],
            ["Hot Shot (5 pcs)", 300, "Spicy popcorn-style chicken bites served hot.", null, IMG.hotShot],
            ["BBQ Wings (5 pcs)", 350, "Crispy wings tossed in smoky sweet BBQ glaze.", null, IMG.wingsBbq],
            ["Tender Pops (8 pcs)", 750, "8 pieces of juicy boneless chicken tenders with dipping sauce.", null, IMG.tenderPops]
        ]
    },
    {
        t: "Pasta",
        icon: "🍝",
        sz: ["F1", "F2"],
        i: [
            ["Cheese Pasta", [400, 750], "Penne pasta baked in rich creamy cheese sauce.", null, IMG.pastaCheese],
            ["Alfredo Pasta", [450, 800], "Creamy white sauce pasta with grilled chicken & herbs.", "Popular", IMG.pastaAlfredo],
            ["Crunchy Pasta", [450, 800], "Creamy cheesy pasta topped with crispy zinger chunks.", null, IMG.pastaCrunchy]
        ]
    },
    {
        t: "Fries",
        icon: "🍟",
        i: [
            ["Regular Fries", 200, "Crispy golden salted French fries.", null, IMG.friesReg],
            ["Medium Fries", 300, "Generous portion of hot & crunchy fries.", null, IMG.friesMed],
            ["Family Fries", 450, "Large sharing box of golden fries.", null, IMG.friesFam],
            ["Loaded Fries", 600, "Fries topped with chicken chunks, melted cheese, jalapenos & sauces.", "Best Seller", IMG.friesLoaded]
        ]
    },
    {
        t: "Desserts",
        icon: "🍫",
        i: [
            ["Brownie", 700, "Rich fudgy chocolate brownie served warm.", null, IMG.dessertBrownie],
            ["Molten Lava", 550, "Warm chocolate cake with a gooey liquid chocolate center.", null, IMG.dessertLava]
        ]
    }
];

const $ = s => document.querySelector(s);
const fmt = n => "Rs " + n.toLocaleString("en-US");
const slug = t => t.toLowerCase().replace(/[^a-z]+/g, "-");

let cart = {};
let searchTerm = "";
let receiptActive = false;

const directBtn = $("#send");
const orderFormWrap = $("#orderFormWrap");
const receiptBox = $("#receiptBox");

$("#catIcons").innerHTML = MENU.map(sec => `
  <a href="#${slug(sec.t)}" class="cat-card">
    <div class="cat-emoji">${sec.icon}</div>
    <span class="cat-label">${sec.t}</span>
  </a>
`).join("");

function getCardConfig(card) {
    const addBtn = card.querySelector(".add");
    const base = +addBtn.dataset.base || 0;
    const extraAllowed = card.dataset.extraAllowed === "1";
    const extraPrice = +card.dataset.extraPrice || 0;
    const cb = card.querySelector(".extra-cb");
    const extra = extraAllowed && cb && cb.checked ? extraPrice : 0;
    const unitPrice = base + extra;
    const size = addBtn.dataset.z || "";
    const sizePart = size ? ` (${size})` : "";
    const extraPart = extra > 0 ? ` + Extra Topping (+Rs ${extra})` : "";
    const label = `${card.dataset.name}${sizePart}${extraPart}`;
    const key = `${label}__${unitPrice}`;

    return { base, extra, unitPrice, size, label, key };
}

function removeItemFromCart(key, card = null) {
    if (cart[key]) {
        delete cart[key];
    }
    if (card) {
        card.dataset.qty = 1;
    }
    renderCart();
}

function syncCardUI(card) {
    const cfg = getCardConfig(card);
    const inCartQty = (cart[cfg.key] && cart[cfg.key].q) || 0;
    const displayQty = inCartQty > 0
        ? Math.min(inCartQty, MAX_ITEM_QTY)
        : Math.min(MAX_ITEM_QTY, Math.max(1, +card.dataset.qty || 1));

    card.dataset.qty = displayQty;
    const qtyValEl = card.querySelector(".card-qty-val");
    const priceEl = card.querySelector(".price");
    const addBtn = card.querySelector(".add");
    const removeBtn = card.querySelector(".card-remove-btn");

    if (qtyValEl) qtyValEl.textContent = displayQty;
    if (priceEl) priceEl.textContent = fmt(cfg.unitPrice * displayQty);

    if (inCartQty > 0) {
        addBtn.classList.add("in-cart");
        addBtn.textContent = `✓ In Cart (${inCartQty})`;
        if (removeBtn) removeBtn.style.display = "inline-flex";
    } else {
        addBtn.classList.remove("in-cart");
        addBtn.textContent = "+ Add to Cart";
        if (removeBtn) removeBtn.style.display = "none";
    }
}

function refreshAllCardButtons() {
    document.querySelectorAll(".food-card").forEach(card => syncCardUI(card));
}

function renderMenu() {
    const q = searchTerm.trim().toLowerCase();

    const html = MENU.map(sec => {
        const secId = slug(sec.t);
        const filteredItems = sec.i.filter(it => {
            if (!q) return true;
            return (
                it[0].toLowerCase().includes(q) ||
                (it[2] || "").toLowerCase().includes(q) ||
                sec.t.toLowerCase().includes(q)
            );
        });

        if (!filteredItems.length) return "";

        const cardsHtml = filteredItems.map(it => {
            const sized = Array.isArray(it[1]);
            const basePrice = sized ? it[1][0] : it[1];
            const defaultSize = sized ? sec.sz[0] : "";
            const desc = it[2] || "";
            const badge = it[3] || "";
            const itemImg = it[4] || FALLBACK_IMG;
            const extraPrice = sec.extraTopping ? EXTRA_TOPPING_PRICES[0] : 0;

            return `
        <article class="food-card" data-name="${it[0]}" data-qty="1" data-extra-allowed="${sec.extraTopping ? "1" : "0"}" data-extra-price="${extraPrice}">
          <div class="card-img-wrap">
            <img src="${itemImg}" alt="${it[0]}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
            ${badge ? `<span class="card-tag">${badge}</span>` : ""}
          </div>
          <div class="card-body">
            <div>
              <h3 class="card-title">${it[0]}</h3>
              ${desc ? `<p class="card-desc">${desc}</p>` : ""}
            </div>

            ${sized ? `
              <div class="chips" role="group" aria-label="Select size">
                ${sec.sz.map((z, j) => `
                  <button type="button" class="chip" data-j="${j}" data-p="${it[1][j]}" data-z="${z}" aria-pressed="${j === 0}">
                    ${z}
                  </button>
                `).join("")}
              </div>
            ` : ""}

            ${sec.extraTopping ? `
              <label class="extra-toggle">
                <input type="checkbox" class="extra-cb">
                <span>Extra Topping (+Rs <strong class="ex-amt">${extraPrice}</strong>)</span>
              </label>
            ` : ""}

            <div class="card-qty-row">
              <span class="card-qty-label">Quantity</span>
              <div class="card-qty-controls">
                <button type="button" class="card-qty-btn" data-delta="-1" aria-label="Decrease item quantity">-</button>
                <span class="card-qty-val">1</span>
                <button type="button" class="card-qty-btn" data-delta="1" aria-label="Increase item quantity">+</button>
              </div>
            </div>

            <div class="card-foot">
              <span class="price">${fmt(basePrice)}</span>
              <div class="card-action-group">
                <button type="button" class="card-remove-btn" style="display:none;" aria-label="Remove item from cart">Remove</button>
                <button type="button" class="add" data-base="${basePrice}" data-z="${defaultSize}">+ Add to Cart</button>
              </div>
            </div>
          </div>
        </article>
      `;
        }).join("");

        return `
      <section class="menu-section" id="${secId}">
        <div class="sec-title-wrap">
          <h2>${sec.icon} ${sec.t.toUpperCase()}</h2>
          ${sec.note ? `<span class="sec-note">${sec.note}</span>` : ""}
        </div>
        <div class="cards-grid">${cardsHtml}</div>
      </section>
    `;
    }).join("");

    $("#menu").innerHTML = html || `<div class="empty-search">No items matched "<strong>${searchTerm}</strong>". Try searching Pizza, Zinger, Deal, or Fries.</div>`;
    refreshAllCardButtons();
}

$("#menu").addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    const cb = e.target.closest(".extra-cb");
    const qtyBtn = e.target.closest(".card-qty-btn");
    const removeBtn = e.target.closest(".card-remove-btn");
    const addBtn = e.target.closest(".add");
    const card = e.target.closest(".food-card");
    if (!card) return;

    if (chip) {
        card.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === chip));
        const btn = card.querySelector(".add");
        btn.dataset.base = chip.dataset.p;
        btn.dataset.z = chip.dataset.z;

        if (card.dataset.extraAllowed === "1") {
            const idx = +chip.dataset.j;
            const newExtra = EXTRA_TOPPING_PRICES[idx] || 0;
            card.dataset.extraPrice = newExtra;
            const amtEl = card.querySelector(".ex-amt");
            if (amtEl) amtEl.textContent = newExtra;
        }
        syncCardUI(card);
    }

    if (cb) {
        syncCardUI(card);
    }

    if (qtyBtn) {
        const delta = +qtyBtn.dataset.delta || 0;
        const cfg = getCardConfig(card);
        const existing = cart[cfg.key];

        if (existing && existing.q > 0) {
            const nextCartQty = existing.q + delta;
            if (nextCartQty <= 0) {
                removeItemFromCart(cfg.key, card);
            } else {
                existing.q = Math.min(MAX_ITEM_QTY, nextCartQty);
                card.dataset.qty = existing.q;
                renderCart();
            }
        } else {
            const nextDraftQty = Math.min(MAX_ITEM_QTY, Math.max(1, (+card.dataset.qty || 1) + delta));
            card.dataset.qty = nextDraftQty;
            syncCardUI(card);
        }
    }

    if (removeBtn) {
        const cfg = getCardConfig(card);
        removeItemFromCart(cfg.key, card);
    }

    if (addBtn) {
        const cfg = getCardConfig(card);
        const addQty = Math.min(MAX_ITEM_QTY, Math.max(1, +card.dataset.qty || 1));
        if (cart[cfg.key] && cart[cfg.key].q > 0) {
            // Agar item pehle se cart mein hai aur dobara click kiya jaye to remove/toggle karein
            removeItemFromCart(cfg.key, card);
        } else {
            cart[cfg.key] = { nm: cfg.label, p: cfg.unitPrice, q: addQty };
            card.dataset.qty = cart[cfg.key].q;
            renderCart();
        }
    }
});

function renderCart() {
    const entries = Object.entries(cart).filter(([, x]) => x && x.q > 0);
    const count = entries.reduce((s, [, x]) => s + x.q, 0);
    const total = entries.reduce((s, [, x]) => s + x.q * x.p, 0);

    $("#topCount").textContent = count;
    $("#open").disabled = !count;
    $("#cnt").textContent = count ? `🛒 View Cart (${count} item${count > 1 ? "s" : ""})` : "Your cart is empty";
    $("#tot").textContent = count ? fmt(total) : "";
    $("#sum").textContent = fmt(total);

    $("#lines").innerHTML = entries.length
        ? `
      <div class="bill-head-row">
        <span>Item</span>
        <span>Qty</span>
        <span>Rate</span>
        <span>Total</span>
      </div>
      <div class="bill-rows">
        ${entries.map(([k, x], idx) => `
          <div class="bill-row">
            <div class="bill-item" title="${x.nm}">${idx + 1}. ${x.nm}</div>
            <div class="bill-qty">
              <button type="button" data-k="${k}" data-d="-1" aria-label="Decrease quantity">-</button>
              <span>${x.q}</span>
              <button type="button" data-k="${k}" data-d="1" aria-label="Increase quantity">+</button>
            </div>
            <div class="bill-rate">${fmt(x.p)}</div>
            <div class="bill-line-tot">${fmt(x.q * x.p)}</div>
          </div>
        `).join("")}
      </div>
      <div class="bill-more-wrap">
        <button type="button" class="bill-add-more" id="addMoreMenuBtn">+ Add More Items</button>
      </div>
    `
        : `<div class="empty-cart-note">Cart mein abhi koi item nahi hai.</div>`;

    const moreBtn = $("#addMoreMenuBtn");
    if (moreBtn) {
        moreBtn.onclick = () => {
            closeDrawer();
            $("#menu").scrollIntoView({ behavior: "smooth" });
        };
    }

    refreshAllCardButtons();

    if (!count && !receiptActive) {
        $("#panel").classList.remove("open");
    }
}

function showFormView() {
    receiptActive = false;
    receiptBox.style.display = "none";
    receiptBox.innerHTML = "";
    orderFormWrap.style.display = "block";
}

function openDrawer() {
    if (Object.values(cart).some(x => x.q > 0)) {
        showFormView();
    }
    renderCart();
    $("#panel").classList.add("open");
}

function closeDrawer() {
    $("#panel").classList.remove("open");
    if (receiptActive) {
        showFormView();
    }
}

function validateOrder() {
    const items = Object.values(cart).filter(x => x.q > 0);
    const nm = $("#nm").value.trim();
    const ph = $("#ph").value.trim();
    const ad = $("#ad").value.trim();
    const note = $("#nt").value.trim();

    if (!items.length) {
        $("#err").textContent = "Please add at least one item to your cart first.";
        return null;
    }
    if (!nm || !ph || !ad) {
        $("#err").textContent = "Please enter your Name, Mobile Number, and Delivery Address.";
        return null;
    }

    $("#err").textContent = "";
    const total = items.reduce((s, x) => s + x.q * x.p, 0);
    return { items, nm, ph, ad, note, total };
}

function saveOrderLocally(orderData, orderId) {
    const record = {
        id: orderId,
        time: new Date().toLocaleString(),
        customer: orderData.nm,
        phone: orderData.ph,
        address: orderData.ad,
        note: orderData.note,
        items: orderData.items,
        total: orderData.total
    };

    const saved = JSON.parse(localStorage.getItem("rfc_orders") || "[]");
    saved.unshift(record);
    localStorage.setItem("rfc_orders", JSON.stringify(saved));
}

function sendOrderInBackground(orderData, orderId) {
    if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL.includes("PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE")) {
        return;
    }

    const itemsText = orderData.items
        .map(x => `${x.q}x ${x.nm} (${fmt(x.q * x.p)})`)
        .join(", ");

    const payload = {
        orderId,
        name: orderData.nm,
        phone: orderData.ph,
        address: orderData.ad,
        itemsText,
        total: orderData.total,
        note: orderData.note || "None"
    };

    try {
        fetch(APPS_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            keepalive: true,
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
        }).catch(() => {});
    } catch (_) {}
}

function renderWaitingConfirmation(orderData, orderId) {
    receiptActive = true;
    cart = {};
    $("#nm").value = "";
    $("#ph").value = "";
    $("#ad").value = "";
    $("#nt").value = "";
    renderCart();

    orderFormWrap.style.display = "none";
    receiptBox.style.display = "block";
    $("#panel").classList.add("open");

    receiptBox.innerHTML = `
    <div class="receipt-card">
      <div class="receipt-badge">⏳ SENT TO RIZWAN FOOD CAFE</div>
      <h3>Order Received — Waiting for Confirmation</h3>
      <p class="receipt-sub">
        Your order has been sent to <strong>Rizwan Food Cafe</strong>. Please wait for our confirmation SMS/WhatsApp message — once you confirm your order, we will start preparing and dispatching it.
      </p>
      <p class="receipt-sub">Order ID: <strong>${orderId}</strong> • Customer: <strong>${orderData.nm}</strong> • Cash on Delivery</p>
      <div class="receipt-items">
        ${orderData.items.map(x => `
          <div class="receipt-row">
            <span>${x.q}x ${x.nm}</span>
            <strong>${fmt(x.q * x.p)}</strong>
          </div>
        `).join("")}
      </div>
      <div class="receipt-meta">
        <div><strong>Delivery Address:</strong> ${orderData.ad} (Minchinabad)</div>
        <div><strong>Phone:</strong> ${orderData.ph}</div>
        ${orderData.note ? `<div><strong>Note:</strong> ${orderData.note}</div>` : ""}
      </div>
      <div class="receipt-total">
        <span>Total Payable</span>
        <span>${fmt(orderData.total)}</span>
      </div>
      <button type="button" class="send" id="doneReceipt">Order More Items</button>
    </div>
  `;

    $("#doneReceipt").onclick = closeDrawer;
}

directBtn.onclick = () => {
    const data = validateOrder();
    if (!data) return;

    const orderId = "RFC-" + Math.floor(100000 + Math.random() * 900000);
    saveOrderLocally(data, orderId);
    sendOrderInBackground(data, orderId);
    renderWaitingConfirmation(data, orderId);
};

$("#lines").addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn || !cart[btn.dataset.k]) return;
    const nextQ = cart[btn.dataset.k].q + (+btn.dataset.d);
    if (nextQ <= 0) {
        delete cart[btn.dataset.k];
    } else {
        cart[btn.dataset.k].q = Math.min(MAX_ITEM_QTY, nextQ);
    }
    renderCart();
});

$("#searchInput").addEventListener("input", e => {
    searchTerm = e.target.value;
    renderMenu();
});

$("#open").onclick = openDrawer;
$("#openTop").onclick = openDrawer;
$("#close").onclick = closeDrawer;

$("#panel").addEventListener("click", e => {
    if (e.target.id === "panel") closeDrawer();
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeDrawer();
});

renderMenu();
renderCart();