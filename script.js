// =====================================
// PAPEL & COLOR - FUNCIONES JAVASCRIPT
// =====================================


// MENÚ RESPONSIVE

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("show");

    menuToggle.textContent =
        nav.classList.contains("show") ? "✕" : "☰";
});

// Cerrar menú al seleccionar una sección

document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});


// FILTROS DE PRODUCTOS

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

let currentFilter = "todos";

function filterProducts() {

    const search = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    productCards.forEach(card => {

        const category = card.dataset.category;
        const name = card.dataset.name;

        const matchesCategory =
            currentFilter === "todos" ||
            category === currentFilter;

        const matchesSearch = name.includes(search);

        if (matchesCategory && matchesSearch) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    noResults.hidden = visibleCount !== 0;
}

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        filterProducts();

    });

});

searchInput.addEventListener("input", filterProducts);


// FILTROS DESDE LAS CATEGORÍAS

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        currentFilter = card.dataset.category;

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === currentFilter
            );
        });

        filterProducts();

    });

});


// CARRITO DE COMPRAS

let cart = [];

const cartButton = document.getElementById("cartButton");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");


// Abrir carrito

function openCart() {
    cartPanel.classList.add("show");
    cartOverlay.classList.add("show");
}

// Cerrar carrito

function hideCart() {
    cartPanel.classList.remove("show");
    cartOverlay.classList.remove("show");
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
cartOverlay.addEventListener("click", hideCart);


// AGREGAR PRODUCTOS

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(
            item => item.name === name
        );

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        // Mostrar confirmación visual

        const originalText = button.textContent;

        button.textContent = "✓ Agregado";

        setTimeout(() => {
            button.textContent = originalText;
        }, 1000);

    });

});


// ACTUALIZAR CARRITO

function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Tu carrito está vacío 🌸</p>';

    }

    let total = 0;
    let quantityTotal = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;
        quantityTotal += item.quantity;

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        const info = document.createElement("div");

        const title = document.createElement("h4");
        title.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            "$" + (item.price * item.quantity).toFixed(2);

        info.append(title, price);

        const controls = document.createElement("div");
        controls.className = "cart-quantity";

        const decrease = document.createElement("button");
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", "Disminuir cantidad");

        decrease.addEventListener("click", () => {
            changeQuantity(index, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.setAttribute("aria-label", "Aumentar cantidad");

        increase.addEventListener("click", () => {
            changeQuantity(index, 1);
        });

        const remove = document.createElement("button");
        remove.textContent = "🗑";
        remove.setAttribute("aria-label", "Eliminar producto");

        remove.addEventListener("click", () => {
            removeProduct(index);
        });

        controls.append(
            decrease,
            quantity,
            increase,
            remove
        );

        itemElement.append(info, controls);

        cartItems.appendChild(itemElement);

    });

    cartCount.textContent = quantityTotal;

    cartTotal.textContent = "$" + total.toFixed(2);

}


// CAMBIAR CANTIDAD

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();

}


// ELIMINAR PRODUCTO

function removeProduct(index) {

    cart.splice(index, 1);

    updateCart();

}


// FINALIZAR COMPRA

const checkoutButton =
    document.getElementById("checkoutButton");

checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Tu carrito está vacío. ¡Agrega algunos productos! 🌸");

        return;

    }

    let message = "¡Hola! Quiero realizar este pedido:\n\n";

    cart.forEach(item => {

        message +=
            `${item.quantity} x ${item.name} - $${(item.price * item.quantity).toFixed(2)}\n`;

    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    message += `\nTotal: $${total.toFixed(2)}`;

    message += "\n\nQuisiera información para completar mi compra.";

    // Abrir aplicación de correo para preparar el pedido

    const subject = encodeURIComponent("Pedido de Papel & Color");
    const body = encodeURIComponent(message);

    window.location.href =
        `mailto:hola@papelycolor.com?subject=${subject}&body=${body}`;

});


// FORMULARIO DE SUSCRIPCIÓN

const newsletterForm =
    document.getElementById("newsletterForm");

const emailInput =
    document.getElementById("emailInput");

const newsletterMessage =
    document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (!email || !emailInput.checkValidity()) {

        newsletterMessage.textContent =
            "Por favor, escribe un correo válido.";

        return;

    }

    newsletterMessage.textContent =
        "¡Gracias por suscribirte! 💗";

    newsletterForm.reset();

});


// CERRAR CARRITO CON ESCAPE

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        hideCart();
    }

});


// INICIALIZAR

updateCart();

console.log("¡Bienvenido a Papel & Color! 🌸");