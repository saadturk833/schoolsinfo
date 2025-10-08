// Form Validation
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("❌ Please fill all fields!");
    return false;
  }

  if (!email.includes("@")) {
    alert("❌ Please enter a valid email address!");
    return false;
  }

  alert("✅ Thank you for your feedback, " + name + "! We will contact you soon.");
  return true;
}

// Navbar Effect on Scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Add animation to sections when page loads
document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("section");
  sections.forEach(sec => {
    sec.classList.add("animate");
  });
});
// Search Functionality
function searchProducts() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const title = card.querySelector(".card-title").innerText.toLowerCase();
    if (title.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
// Dark Mode Toggle
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  const btn = document.getElementById("darkModeBtn");
  if (document.body.classList.contains("dark-mode")) {
    btn.innerHTML = "☀️ Light Mode";
    document.querySelector(".hero").style.filter = "brightness(0.7)";
  } else {
    btn.innerHTML = "🌙 Dark Mode";
    document.querySelector(".hero").style.filter = "brightness(1)";
  }
}


//  why shop with us cart 
let cartCount = 0;

function addToCart(productName) {
  cartCount++;
  alert(`✅ "${productName}" added to cart!\nTotal items: ${cartCount}`);
}

// Back to Top Button
const backToTopButton = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopButton.classList.add('show');
  } else {
    backToTopButton.classList.remove('show');
  }
});