// Sample menu data
const menuItems = [
  { "id": 1, "name": "Cheeseburger", "price": 5.99, "imgSrc": "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { "id": 2, "name": "Pizza", "price": 8.99, "imgSrc": "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" },
  { "id": 3, "name": "Tacos", "price": 3.99, "imgSrc": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80" },
  { "id": 4, "name": "Sushi", "price": 11.99, "imgSrc": "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=1000&q=80" },
  { "id": 5, "name": "Pasta", "price": 9.99, "imgSrc": "https://images.unsplash.com/photo-1598866594230-a7c12756260f?auto=format&fit=crop&w=1000&q=80" },
  { "id": 6, "name": "Fried Chicken", "price": 7.99, "imgSrc": "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=1000&q=80" },
  { "id": 7, "name": "Grilled Cheese Sandwich", "price": 4.99, "imgSrc": "https://plus.unsplash.com/premium_photo-1738802845392-0a32bb23e2ac?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z3JlZWwlMjBjaGVzZSUyMHNhbmR3aWNofGVufDB8fDB8fHww" },
  { "id": 8, "name": "Steak", "price": 15.99, "imgSrc": "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1000&q=80" },
  { "id": 9, "name": "Caesar Salad", "price": 6.99, "imgSrc": "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1000&q=80" },
  { "id": 10, "name": "Fish and Chips", "price": 8.49, "imgSrc": "https://media.istockphoto.com/id/2177094108/photo/british-fish-and-chips-with-mashed-peas-tartar-and-ketchup-sauce.webp?a=1&b=1&s=612x612&w=0&k=20&c=1M2XUCkSHyMm2MPG8fAsilQJ_U4F6bS8151uTuJrO2g=" },
  { "id": 11, "name": "Ramen", "price": 9.49, "imgSrc": "https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmFtZW58ZW58MHx8MHx8fDA%3D" },
  { "id": 12, "name": "Burrito", "price": 7.49, "imgSrc": "https://plus.unsplash.com/premium_photo-1664478244517-513dc18af854?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YnVycml0b3xlbnwwfHwwfHx8MA%3D%3D" },
  { "id": 13, "name": "Pho", "price": 8.99, "imgSrc": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80" },
  { "id": 14, "name": "Pad Thai", "price": 9.99, "imgSrc": "https://plus.unsplash.com/premium_photo-1664472637341-3ec829d1f4df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGFkJTIwdGhhaXxlbnwwfHwwfHx8MA%3D%3D" },
  { "id": 15, "name": "Gyro", "price": 6.49, "imgSrc": "https://images.unsplash.com/photo-1734974121561-11aee7d3cebd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3lyb3xlbnwwfHwwfHx8MA%3D%3D" },
  { "id": 16, "name": "Ice Cream", "price": 3.99, "imgSrc": "https://images.unsplash.com/photo-1629385701021-fcd568a743e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aWNlJTIwY3JlYW18ZW58MHx8MHx8fDA%3D" },
  { "id": 17, "name": "Smoothie", "price": 4.99, "imgSrc": "https://images.unsplash.com/photo-1570696516188-ade861b84a49?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fFNtb290aGllfGVufDB8fDB8fHww" },
  { "id": 18, "name": "Apple Pie", "price": 4.49, "imgSrc": "https://images.unsplash.com/photo-1621743478914-cc8a86d7e7b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QXBwbGUlMjBQaWV8ZW58MHx8MHx8fDA%3D" },
  { "id": 19, "name": "Chocolate Cake", "price": 5.49, "imgSrc": "https://images.unsplash.com/photo-1605807646983-377bc5a76493?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Q2hvY29sYXRlJTIwQ2FrZXxlbnwwfHwwfHx8MA%3D%3D" },
  { "id": 20, "name": "Pancakes", "price": 4.99, "imgSrc": "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UGFuY2FrZXN8ZW58MHx8MHx8fDA%3D" },
  { "id": 21, "name": "Cupcake", "price": 2.99, "imgSrc": "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fEN1cGNha2V8ZW58MHx8MHx8fDA%3D" },
  { "id": 22, "name": "Crepes", "price": 5.99, "imgSrc": "https://images.unsplash.com/photo-1695518069327-60d7601794a4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fENyZXBlc3xlbnwwfHwwfHx8MA%3D%3D" },
  { "id": 23, "name": "Club Sandwich", "price": 6.99, "imgSrc": "https://images.unsplash.com/photo-1712746784291-e29d5d2694d4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2x1YiUyMFNhbmR3aWNofGVufDB8fDB8fHww" },
  { "id": 24, "name": "Falafel", "price": 5.49, "imgSrc": "https://plus.unsplash.com/premium_photo-1668618295652-4dab74ecd966?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fEZhbGFmZWx8ZW58MHx8MHx8fDA%3D" },
  { "id": 25, "name": "Curry", "price": 9.49, "imgSrc": "https://images.unsplash.com/photo-1631452180539-96aca7d48617?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEN1cnJ5fGVufDB8fDB8fHww" }
];


let cart = [];

// Authentication functions
function handleLogin() {
  alert('Login functionality would be implemented here! 👤');
  updateOutput('User clicked Login button');
}

function handleSignup() {
  alert('Sign Up functionality would be implemented here! ✨');
  updateOutput('User clicked Sign Up button');
}

// Render menu items
function renderMenu(items = menuItems) {
  const grid = document.getElementById('menuItems');
  grid.innerHTML = items.map(item => `
    <div class="card" onclick="addToCart(${item.id})">
      <img src="${item.imgSrc}" alt="${item.name}" />
      <div class="info">
        <div class="row">
          <span class="name">${item.name}</span>
          <span class="price">${item.price}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Add to cart
function addToCart(itemId) {
  const item = menuItems.find(i => i.id === itemId);
  cart.push(item);
  updateOutput(`Added ${item.name} to cart - $${item.price}`);
}

// Update output
function updateOutput(message) {
  const output = document.getElementById('output');
  output.textContent += `${new Date().toLocaleTimeString()}: ${message}\n`;
  output.scrollTop = output.scrollHeight;
}

// Search functionality
document.getElementById('searchInput').addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filteredItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm)
  );
  renderMenu(filteredItems);
});

// Order panel functionality
document.getElementById('viewOrderBtn').addEventListener('click', () => {
  const panel = document.getElementById('orderPanel');
  const orderList = document.getElementById('orderList');

  if (cart.length === 0) {
    orderList.innerHTML = '<li>Your cart is empty 🛒</li>';
  } else {
    orderList.innerHTML = cart.map(item => `
      <li>
        <span>${item.name}</span>
        <span>$${item.price}</span>
      </li>
    `).join('');
  }

  panel.classList.remove('hidden');
});

document.getElementById('closePanel').addEventListener('click', () => {
  document.getElementById('orderPanel').classList.add('hidden');
});

document.getElementById('orderBtn').addEventListener('click', () => {
  if (cart.length > 0) {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    updateOutput(`Order placed! Total: $${total.toFixed(2)} 🎉`);
    cart = [];
  } else {
    updateOutput('Cart is empty. Add some items first! 🛒');
  }
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length > 0) {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    updateOutput(`Checkout completed! Total: $${total.toFixed(2)} ✅`);
    cart = [];
    document.getElementById('orderPanel').classList.add('hidden');
  }
});

// Initialize
renderMenu();
updateOutput('Welcome to Foodies Hub! 🍔');