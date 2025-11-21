/* =========================================
   IA#2: JavaScript Functionality - Halo Haven
   Developed by: Camaria Simpson
   ========================================= */

/* --------- LOGIN VALIDATION --------- */
function validateLogin() {
  const user = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value.trim();

  if (user === "" || pass === "") {
    alert("Please fill in all fields.");
    return false;
  }

  alert("Welcome back, " + user + "!");
  window.location.href = "products.html";
  return false;
}

/* --------- REGISTRATION VALIDATION --------- */
function validateRegister() {
  const fullName = document.getElementById("full_name").value.trim();
  const dob = document.getElementById("dob").value.trim();
  const email = document.getElementById("email").value.trim();
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const confirmPass = document.getElementById("confirmPassword").value.trim();

  if (!fullName || !dob || !email || !user || !pass || !confirmPass) {
    alert("Please fill in all fields.");
    return false;
  }

  if (!email.includes("@")) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (pass !== confirmPass) {
    alert("Passwords do not match!");
    return false;
  }

  alert("Registration successful! You can now log in.");
  window.location.href = "login.html";
  return false;
}

/* --------- CART FUNCTIONALITY --------- */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

/* Display cart items */
function displayCart() {
  const cartItems = document.getElementById("cart-items");
  const cartSummary = document.getElementById("cart-summary");

  if (!cartItems || !cartSummary) return;

  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<h2>Your cart is empty.</h2>";
    cartSummary.innerHTML = "";
    return;
  }

  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <p>${item.name} - $${item.price.toFixed(2)}</p>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(div);
    total += item.price;
  });

  cartSummary.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;
}

/* Remove single item */
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

/* Clear all items */
function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  alert("Cart cleared!");
  displayCart();
}

/* --------- CHECKOUT CONFIRMATION --------- */
function confirmCheckout(event) {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return false;
  }

  alert("Order confirmed! Thank you for shopping at Halo Haven");
  clearCart();
  window.location.href = "index.html";
}

/* --------- AUTO LOAD CART ON PAGE LOAD --------- */
document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("cart.html")) {
    displayCart();
  }
});
