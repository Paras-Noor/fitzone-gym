// Mobile menu
var menuBtn = document.getElementById("menuBtn");
var nav = document.getElementById("nav");
if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

// Highlight the current page in the menu
var current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach(function (link) {
  if (link.getAttribute("href") === current) {
    link.classList.add("active");
  }
});

// BMI calculator
var bmiForm = document.getElementById("bmiForm");
if (bmiForm) {
  bmiForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var weight = parseFloat(document.getElementById("weight").value);
    var heightCm = parseFloat(document.getElementById("height").value);
    var out = document.getElementById("bmiResult");

    if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
      out.textContent = "Please enter a valid weight and height.";
      return;
    }

    var h = heightCm / 100;
    var bmi = weight / (h * h);
    var group = "";
    if (bmi < 18.5) { group = "Underweight"; }
    else if (bmi < 25) { group = "Normal weight"; }
    else if (bmi < 30) { group = "Overweight"; }
    else { group = "Obese"; }

    out.textContent = "Your BMI is " + bmi.toFixed(1) + " (" + group + ")";
  });
}

// Contact form check
var form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var out = document.getElementById("formMsg");
    if (name === "" || email.indexOf("@") === -1 || message === "") {
      out.style.color = "#ff5252";
      out.textContent = "Please fill in all fields with a valid email.";
    } else {
      out.style.color = "#4caf50";
      out.textContent = "Thanks " + name + "! Your message was received (demo only).";
      form.reset();
    }
  });
}
