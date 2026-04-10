let cart = [];

function addToCart(name, price) {
    cart.push({name, price});
    updateCart();
}

function updateCart() {
    document.getElementById("cart-count").innerText = cart.length;
}

function toggleCart() {
    let list = document.getElementById("cart-items");
    list.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item.name + " - " + item.price + " ₸";
        list.appendChild(li);
    });

    document.getElementById("cart").classList.toggle("open");
}

/* WhatsApp */
function orderWhatsApp() {
    let text = "Здравствуйте! Заказ:%0A";
    let total = 0;

    cart.forEach(item => {
        text += item.name + " - " + item.price + "₸%0A";
        total += item.price;
    });

    text += "%0AИтого: " + total + "₸";

    window.open("https://wa.me/77780265555?text=" + text);
}

/* SEARCH */
function searchProducts() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let text = card.innerText.toLowerCase();
        card.style.display = text.includes(input) ? "block" : "none";
    });
}

/* RATING */
function rate(el, rating) {
    let stars = el.parentElement.children;

    for (let i = 0; i < stars.length; i++) {
        stars[i].innerText = i < rating ? "⭐" : "☆";
    }
}

/* LANGUAGE */
let lang = "ru";

function switchLang() {
    lang = lang === "ru" ? "kz" : "ru";

    document.querySelectorAll("[data-ru]").forEach(el => {
        el.innerText = el.getAttribute("data-" + lang);
    });
}