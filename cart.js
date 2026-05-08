let cart = [];

export function getCart() {
  return cart;
}

export function addItem(product) {
  const exist = cart.find((p) => p.id === product.id);

  if (!exist) {
    cart.push({ ...product, qty: 1 });
  }
}

export function increase(id) {
  const item = cart.find((p) => p.id === id);
  item.qty++;
}

export function decrease(id) {
  const item = cart.find((p) => p.id === id);

  if (item.qty > 1) {
    item.qty--;
  } else {
    cart = cart.filter((p) => p.id !== id);
  }
}

export function remove(id) {
  cart = cart.filter((p) => p.id !== id);
}

export function clearCart() {
  cart = [];
}
