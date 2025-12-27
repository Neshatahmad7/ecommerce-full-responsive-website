let cart = JSON.parse(localStorage.getItem("cart")) || [];
let container = document.getElementById("cart-items");
let totalBox = document.getElementById("total-price");

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
  container.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Cart is empty</p>";
    totalBox.innerText = "";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}">
        <div>
          <h4>${item.name}</h4>
          <p>$${item.price}</p>

          <div class="qty">
            <button onclick="decrease(${index})">−</button>
            <span>${item.quantity}</span>
            <button onclick="increase(${index})">+</button>
          </div>

          <button class="remove" onclick="removeItem(${index})">
            Remove 
          </button>
        </div>
      </div>
    `;
  });

  totalBox.innerText = `Total: $${total}`;
}

function increase(index) {
  cart[index].quantity++;
  saveCart();
  renderCart();
}

function decrease(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

renderCart();