import { products } from "./product.js";
import {
  getCart,
  addItem,
  increase,
  decrease,
  remove,
  clearCart,
} from "./cart.js";

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalEl = document.getElementById("total");
const countEl = document.getElementById("cart-count");
const empty = document.getElementById("empty");
const search = document.getElementById("search");

function renderProducts(list) {
  productList.innerHTML = "";

  list.forEach((p) => {
    const inCart = getCart().find((i) => i.id === p.id);

    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>₱${p.price}</p>
      <button ${inCart ? "disabled" : ""}>
        ${inCart ? "Already in Cart" : "Add to Cart"}
      </button>
    `;

    div.querySelector("button").onclick = () => {
      addItem(p);
      updateCart();
      renderProducts(products);
    };

    productList.appendChild(div);
  });
}

function updateCart() {
  const cart = getCart();
  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
  }

  cart.forEach((item) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    count += item.qty;

    const div = document.createElement("div");

    div.innerHTML = `
      <strong>${item.name}</strong><br>
      ₱${item.price} x ${item.qty} = ₱${subtotal}<br>
      <button>+</button>
      <button>-</button>
      <button>Remove</button>
      <hr>
    `;

    const [plus, minus, rem] = div.querySelectorAll("button");

    plus.onclick = () => {
      increase(item.id);
      updateCart();
    };
    minus.onclick = () => {
      decrease(item.id);
      updateCart();
      renderProducts(products);
    };
    rem.onclick = () => {
      remove(item.id);
      updateCart();
      renderProducts(products);
    };

    cartItems.appendChild(div);
  });

  totalEl.textContent = "Total: ₱" + total;
  countEl.textContent = count;
}

document.getElementById("clear").onclick = () => {
  clearCart();
  updateCart();
  renderProducts(products);
};

document.getElementById("checkout").onclick = () => {
  if (getCart().length === 0) {
    alert("Cart is empty!");
  } else {
    alert("Checkout successful!");
  }
};

search.oninput = (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = products.filter((p) => p.name.toLowerCase().includes(value));
  renderProducts(filtered);
};

renderProducts(products);
updateCart();
