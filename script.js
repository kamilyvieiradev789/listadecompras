const form = document.getElementById("shopping-form");
const list = document.getElementById("shopping-list");
const itemName = document.getElementById("item-name");
const itemPrice = document.getElementById("item-price");
const listTitle = document.getElementById("list-title");
const totalPriceEl = document.getElementById("total-price");
const totalItemsEl = document.getElementById("total-items");

// Bloqueia a inserção de números no nome do produto
itemName.addEventListener("input", () => {
  itemName.value = itemName.value.replace(/[0-9]/g, "");
});

// Permite editar o título da lista ao clicar
listTitle.onclick = () => {
  const newName = prompt("Como se chama esta lista?", listTitle.innerText);
  if (newName) listTitle.innerText = newName;
};

// Formatação BRL enquanto o utilizador digita
itemPrice.oninput = (e) => {
  let v = e.target.value.replace(/\D/g, "");
  v = (v / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  e.target.value = v;
};

form.onsubmit = (e) => {
  e.preventDefault();
  
  const name = itemName.value;
  const qty = document.getElementById("item-quantity").value;
  const priceStr = itemPrice.value || "0,00";
  const priceNum = parseFloat(priceStr.replace(/\./g, "").replace(",", "."));

  const subtotal = priceNum * qty;

  const li = document.createElement("li");
  li.className = "item";
  li.innerHTML = `
    <div class="item-main">
      <strong>${name}</strong>
      <small>${qty} un x R$ ${priceStr}</small>
    </div>
    <div style="display:flex; align-items:center">
      <span class="item-price" data-value="${subtotal}">R$ ${subtotal.toLocaleString("pt-BR", {minimumFractionDigits: 2})}</span>
      <button class="btn-remove" onclick="remove(this)">✕</button>
    </div>
  `;

  list.prepend(li);
  update();
  form.reset();
  itemName.focus();
};

function remove(btn) {
  btn.closest("li").remove();
  update();
}

function update() {
  let total = 0;
  const items = list.querySelectorAll(".item-price");
  items.forEach(i => total += parseFloat(i.getAttribute("data-value")));
  
  totalPriceEl.innerText = `R$ ${total.toLocaleString("pt-BR", {minimumFractionDigits: 2})}`;
  totalItemsEl.innerText = `${items.length} ${items.length === 1 ? 'item' : 'itens'}`;
}

function clearAll() {
  if(confirm("Deseja limpar toda a lista?")) {
    list.innerHTML = "";
    update();
  }
}