
// Loader + page fade in
window.addEventListener('load', () => {
  const page = document.body;
  const loader = document.getElementById('loader');
  setTimeout(()=>{
    loader.style.opacity = '0';
    loader.style.pointerEvents = 'none';
    page.classList.add('ready');
  }, 900);
});

// Simple cart in localStorage
const CART_KEY = 'chiali_cart_v1';
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || '[]');
const setCart = (c) => localStorage.setItem(CART_KEY, JSON.stringify(c));

function addToCart(sku, name) {
  const cart = getCart();
  const existing = cart.find(i => i.sku === sku);
  if (existing) existing.qty += 1; else cart.push({sku, name, qty:1});
  setCart(cart);
  alert('Ajouté au panier: ' + name);
}

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('.add');
  if (addBtn) {
    const card = addBtn.closest('.card');
    const name = card.querySelector('h3').textContent.trim();
    addToCart(addBtn.dataset.sku, name);
  }
  if (e.target.matches('.remove')){
    const tr = e.target.closest('tr');
    const sku = tr.dataset.sku;
    const cart = getCart().filter(i => i.sku !== sku);
    setCart(cart);
    tr.remove();
  }
});

// Render cart table if present
function renderCart() {
  const tbody = document.querySelector('#cartTable tbody');
  if (!tbody) return;
  const cart = getCart();
  tbody.innerHTML = '';
  cart.forEach(item => {
    const tr = document.createElement('tr');
    tr.dataset.sku = item.sku;
    tr.innerHTML = `<td>${item.name}</td>
                    <td>${item.qty}</td>
                    <td><button class="btn remove">Supprimer</button></td>`;
    tbody.appendChild(tr);
  });
}
renderCart();

// Faux checkout
const checkout = document.getElementById('checkoutBtn');
if (checkout) checkout.addEventListener('click', () => {
  alert('Merci ! Nous vous contacterons pour la livraison.');
  setCart([]);
  renderCart();
});
