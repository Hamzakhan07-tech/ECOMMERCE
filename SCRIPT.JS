// Add to Cart Animation
document.querySelectorAll('.add-cart, #modalAddCart').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.innerText = 'Added!';
    btn.style.background = '#28a745';
    setTimeout(() => {
      btn.innerText = 'Add to Cart';
      btn.style.background = '#1a73e8';
    }, 1500);
  });
});

// Product Modal
const modal = document.getElementById('productModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalDescription = document.getElementById('modalDescription');

document.querySelectorAll('.view-detail').forEach((btn, index) => {
  btn.addEventListener('click', () => {
    const product = btn.closest('.product-card');
    modalImage.src = product.querySelector('img').src;
    modalTitle.textContent = product.querySelector('h3').textContent;
    modalPrice.textContent = product.querySelector('p').textContent;
    modalDescription.textContent = "This is a detailed description of " + modalTitle.textContent + ". Perfect for digital product needs.";
    modal.style.display = 'flex';
  });
});

document.querySelector('.close-btn').addEventListener('click', () => {
  modal.style.display = 'none';
});

// Close modal on outside click
window.addEventListener('click', e => {
  if(e.target === modal) modal.style.display = 'none';
});

// Filter Products by Category
document.getElementById('categoryFilter').addEventListener('change', e => {
  const value = e.target.value;
  document.querySelectorAll('.product-card').forEach(card => {
    if(value === 'all' || card.dataset.category === value) card.style.display = 'block';
    else card.style.display = 'none';
  });
});

// Sort Products (simple by price)
document.getElementById('sortFilter').addEventListener('change', e => {
  const grid = document.querySelector('.product-grid');
  const cards = Array.from(grid.children);
  if(e.target.value === 'priceLow') {
    cards.sort((a,b)=>parseFloat(a.querySelector('p').textContent.slice(1)) - parseFloat(b.querySelector('p').textContent.slice(1)));
  } else if(e.target.value === 'priceHigh') {
    cards.sort((a,b)=>parseFloat(b.querySelector('p').textContent.slice(1)) - parseFloat(a.querySelector('p').textContent.slice(1)));
  }
  cards.forEach(card => grid.appendChild(card));
});
// Open & Close Auth Modal
function openAuthModal() {
  document.getElementById('authModal').style.display = 'flex';
}
function closeAuthModal() {
  document.getElementById('authModal').style.display = 'none';
}

// Toggle Login/Register Form
function toggleAuthForm() {
  const title = document.getElementById('authTitle');
  const toggleText = document.getElementById('toggleAuth');
  const form = document.getElementById('authForm');
  
  if(title.textContent === 'Login') {
    title.textContent = 'Register';
    toggleText.innerHTML = 'Already have an account? <span style="cursor:pointer;color:#1a73e8" onclick="toggleAuthForm()">Login</span>';
    form.innerHTML = `
      <input type="text" placeholder="Full Name" required>
      <input type="email" placeholder="Email" required>
      <input type="password" placeholder="Password" required>
      <input type="password" placeholder="Confirm Password" required>
      <button type="submit">Register</button>
    `;
  } else {
    title.textContent = 'Login';
    toggleText.innerHTML = 'Don\'t have an account? <span style="cursor:pointer;color:#1a73e8" onclick="toggleAuthForm()">Register</span>';
    form.innerHTML = `
      <input type="email" placeholder="Email" required>
      <input type="password" placeholder="Password" required>
      <button type="submit">Submit</button>
    `;
  }
}

// Form Submit
document.addEventListener('submit', e => {
  if(e.target.id === 'authForm') {
    e.preventDefault();
    alert(`${document.getElementById('authTitle').textContent} Successful! 🎉`);
    closeAuthModal();
  }
});

// Close modal on outside click
window.addEventListener('click', e => {
  if(e.target === document.getElementById('authModal')) {
    closeAuthModal();
  }
});
