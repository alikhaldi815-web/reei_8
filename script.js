let store = STORE, current = "الكل", cart = [];
const $ = id => document.getElementById(id);
const make = (tag, text = "") => Object.assign(document.createElement(tag), { textContent: text });
const money = n => n + " " + store.currency;

function render() {
  document.documentElement.style.setProperty("--main", store.color);
  document.title = $("name").textContent = store.name;
  $("cats").replaceChildren(...["الكل", ...store.categories].map(c => {
    const b = make("button", c);
    b.className = c === current ? "on" : "";
    b.onclick = () => { current = c; render(); };
    return b;
  }));
  $("products").replaceChildren(...store.products.filter(p => current === "الكل" || p.category === current).map(p => {
    const card = make("article");
    const img = make(p.image ? "img" : "div");
    if (p.image) { img.src = p.image; img.alt = p.name; } else img.className = "noimg";
    const add = make("button", "أضف للسلة");
    add.onclick = () => { cart.push(p); renderCart(); };
    card.append(img, make("h3", p.name), make("p", money(p.price)), add);
    return card;
  }));
  renderCart();
}

function renderCart() {
  $("items").replaceChildren(...cart.map((p, i) => {
    const li = make("li", p.name + " - " + money(p.price));
    const del = make("button", "حذف");
    del.onclick = () => { cart.splice(i, 1); renderCart(); };
    li.append(del);
    return li;
  }));
  const total = cart.reduce((s, p) => s + Number(p.price), 0);
  $("total").textContent = "المجموع: " + money(total);
  $("count").textContent = "السلة (" + cart.length + ")";
  $("order").hidden = !cart.length;
  const msg = "طلب جديد من " + store.name + ":\n" + cart.map(p => "- " + p.name + " " + money(p.price)).join("\n") + "\nالمجموع: " + money(total);
  $("order").href = "https://wa.me/" + store.whatsapp + "?text=" + encodeURIComponent(msg);
}

render();
addEventListener("message", e => {
  if (e.source === parent && parent !== window) { store = e.data; current = "الكل"; cart = []; render(); }
});
