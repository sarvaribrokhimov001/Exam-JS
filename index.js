"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.querySelector(".login-btn");
  if (loginBtn) {
    loginBtn.addEventListener("click", (e) => {
      e.preventDefault();

      const inputs = document.querySelectorAll(".login__input");
      if (inputs.length < 2) return;

      const email = inputs[0].value.trim();
      const password = inputs[1].value.trim();

      if (!email || !password) {
        alert("Email va passwordni to‘ldiring");
        return;
      }

      localStorage.setItem("isAuth", "true");
      localStorage.setItem("userEmail", email);
      window.location.href = "../index.html";
    });
  }

  const signupBtn = document.querySelector(".signup-btn");
  if (signupBtn) {
    signupBtn.addEventListener("click", (e) => {
      e.preventDefault();

      const inputs = document.querySelectorAll(".signup input");
      if (inputs.length < 2) return;

      const email = inputs[0].value.trim();
      const password = inputs[1].value.trim();

      localStorage.setItem(
        "registeredUser",
        JSON.stringify({ email, password })
      );

      alert("Ro‘yxatdan o‘tildi");
      window.location.href = "./login.html";
    });
  }

  if (document.querySelector(".profile")) {
    const isAuth = localStorage.getItem("isAuth");
    if (!isAuth) {
      window.location.href = "./login.html";
    }
  }

  const searchInput = document.querySelector(".navbar__search__part");
  const cards = document.querySelectorAll(".top__course__card");

  if (searchInput && cards.length) {
    searchInput.addEventListener("input", () => {
      const value = searchInput.value.toLowerCase();
      cards.forEach(card => {
        card.style.display = card.innerText
          .toLowerCase()
          .includes(value)
          ? "block"
          : "none";
      });
    });
  }

  const filters = document.querySelectorAll(".big__container__filter__section input[type='checkbox']");

  if (filters.length && cards.length) {
    filters.forEach(filter => {
      filter.addEventListener("change", () => {
        cards.forEach(card => {
          card.style.display = "block"; 
        });
      });
    });
  }

  const profileBtn = document.querySelector(".profile button");
  if (profileBtn) {
    profileBtn.addEventListener("click", (e) => {
      e.preventDefault();

      const inputs = document.querySelectorAll(
        ".profile input, .profile select"
      );

      const data = {};
      inputs.forEach(input => {
        data[input.placeholder || input.name || "field"] = input.value;
      });

      localStorage.setItem("profileData", JSON.stringify(data));
      alert("Profil saqlandi");
    });
  }

  const cart = document.querySelector(".ri-shopping-cart-2-fill");
  if (cart) {
    cart.addEventListener("click", () => {
      alert("Savatcha vaqtincha mavjud emas");
    });
  }
});