
function updateCartCount() {
const cart = getCart();

const total = cart.reduce((sum, item) => {
return sum + item.qty;
}, 0);

document.querySelectorAll(".cart-count").forEach(element => {
element.textContent = total;
});
}

function addToCart(product) {
const cart = getCart();

const existing = cart.find(item =>
item.id === product.id &&
(item.color || "") === (product.color || "") &&
(item.size || "") === (product.size || "")
);

if (existing) {
existing.qty += product.qty;
} else {
cart.push(product);
}

saveCart(cart);
updateCartCount();
}

document.querySelectorAll(".products-card .add-to-cart, .offer-card .add-to-cart").forEach(button => {

    button.addEventListener("click", function () {

        const card = button.closest(".products-card, .offer-card");

        if (!card || !card.dataset.id) return;

        const productInfo = productsData[card.dataset.id];
        const image = card.querySelector("img");

        if (!productInfo || !image) return;

        const product = {
            id: card.dataset.id,
            name: card.dataset.name,
            price: Number(card.dataset.price),
            image: image.getAttribute("src"),
            color: productInfo.colors[0] || "",
            size: productInfo.sizes[0] || "",
            qty: 1
        };

        addToCart(product);
        updateProductControls();

    });

});


function renderCart() {
const cart = getCart();

const emptyMessage = document.querySelector(".cart-empty");
const cartContent = document.querySelector("#cart-content");
const cartItems = document.querySelector("#cart-items");

if (!emptyMessage || !cartContent || !cartItems) return;

emptyMessage.hidden = cart.length > 0;
cartContent.hidden = cart.length === 0;

cartItems.innerHTML = cart.map((item, index) => `
<div class="cart-item">

<img src="${item.image}" alt="${item.name}">

<div>
<h3>${item.name}</h3>

${item.color ? `<p>رنگ: ${item.color}</p>` : ""}

${item.size ? `<p>سایز: ${item.size}</p>` : ""}
</div>

<p class="unit-price">
قیمت واحد:
${Number(item.price).toLocaleString("fa-IR")} تومان
</p>

<div class="quantity-control">

<button type="button"
data-action="decrease"
data-index="${index}">−</button>

<span>${item.qty}</span>

<button type="button"
data-action="increase"
data-index="${index}">+</button>

</div>

<p class="item-total">
جمع:
${(item.price * item.qty).toLocaleString("fa-IR")}
تومان
</p>

<button type="button"
class="remove-item"
data-action="remove"
data-index="${index}">
حذف
</button>

</div>
`).join("");

// محاسبه جمع کل محصولات
const subtotal = cart.reduce((sum, item) => {
return sum + (Number(item.price) * Number(item.qty));
}, 0);

// هزینه ارسال و تخفیف
const shipping = 0;
const discount = 0;

// محاسبه مبلغ نهایی
const finalTotal = subtotal + shipping - discount;

// نمایش مبالغ
document.querySelector("#cart-subtotal").textContent =
subtotal.toLocaleString("fa-IR") + " تومان";

document.querySelector("#cart-discount").textContent =
discount.toLocaleString("fa-IR") + " تومان";

document.querySelector("#cart-final-total").textContent =
finalTotal.toLocaleString("fa-IR") + " تومان";
}


updateCartCount();
renderCart();


const cartItems = document.querySelector("#cart-items");

if (cartItems) {

cartItems.addEventListener("click", function(event) {

const button = event.target.closest("button[data-action]");

if (!button) return;

const index = Number(button.dataset.index);
const action = button.dataset.action;

const cart = getCart();

if (!cart[index]) return;

if (action === "increase") {
cart[index].qty++;
}

else if (action === "decrease") {

if (cart[index].qty > 1) {
cart[index].qty--;
}

}

else if (action === "remove") {
cart.splice(index, 1);
}

saveCart(cart);

updateCartCount();
renderCart();

});

}


const productsData = {
1: {
name: "توپ والیبال MIKASA V300W",
image: "../images/توپ والیبال.jpg",
price: 15000000,
description: "مناسب برای تمرین و مسابقه",
introduction: [
"توپ والیبال MIKASA V300W برای تمرین و بازی والیبال در نظر گرفته شده است.",
"این محصول برای بازیکنانی مناسب است که به دنبال یک توپ مخصوص والیبال هستند."
],
specifications: [
["برند", "MIKASA"],
["مدل", "V300W"],
["نوع محصول", "توپ والیبال"],
["کاربرد", "تمرین و مسابقه"]
],
colors: ["زرد و آبی", "سفید و قرمز"],
sizes: ["5"]
},

2: {
name: "کفش والیبال ADIDAS",
image: "../images/کفش والیبال.jpg",
price: 7000000,
description: "کفشی راحت مناسب تمرین و مسایقه",
introduction: [
"کفش والیبال ADIDAS برای استفاده در فعالیت‌های ورزشی و تمرین والیبال عرضه شده است.",
"این محصول در دسته کفش‌های ورزشی قرار می‌گیرد و امکان انتخاب سایز و رنگ دارد."
],
specifications: [
["برند", "ADIDAS"],
["نوع محصول", "کفش والیبال"],
["گروه کالا", "پوشاک و تجهیزات ورزشی"],
["کاربرد", "تمرین والیبال"]
],
colors: ["مشکی", "آبی"],
sizes: ["40", "41", "42", "43", "44"]
},

3: {
name: "لباس والیبال",
image: "../images/لباس والیبال.jpg",
price: 2000000,
description: "لباس ورزشی تیمی والیبال",
introduction: [
"لباس والیبال برای استفاده بازیکنان هنگام تمرین و فعالیت‌های ورزشی عرضه شده است.",
"این محصول دارای گزینه‌های انتخاب رنگ و سایز است."
],
specifications: [
["نوع محصول", "لباس ورزشی"],
["دسته‌بندی", "پوشاک والیبال"],
["کاربرد", "تمرین و فعالیت ورزشی"]
],
colors: ["مشکی و بنفش"],
sizes: ["S", "M", "L", "XL"]
},

4: {
name: "توپ والیبال MOLTEN",
image: "../images/توپ والیبال2.jpg",
price: 4000000,
description: "توپ مناسب تمرین و مسابقه",
introduction: [
"توپ والیبال MOLTEN یکی از محصولات ورزشی فروشگاه پرواز است.",
"این توپ برای تمرین و بازی والیبال در نظر گرفته شده و در دسته تجهیزات اصلی این ورزش قرار دارد."
],
specifications: [
["برند", "MOLTEN"],
["نوع محصول", "توپ والیبال"],
["کاربرد", "تمرین و مسابقه"],
["سایز", "5"]
],
colors: ["صورتی و آبی", "سبز و قرمز"],
sizes: ["5"]
},

5: {
name: "کفش والیبال NIKE",
image: "../images/کفش والیبال2 (1).jpg",
price: 10000000,
description: "کفش والیبال برای حرفه ای ها!!",
introduction: [
"کفش والیبال NIKE برای استفاده ورزشی و تمرین والیبال عرضه شده است.",
"کاربر می‌تواند با توجه به نیاز خود، رنگ و سایز موردنظر را انتخاب کند."
],
specifications: [
["برند", "NIKE"],
["نوع محصول", "کفش والیبال"],
["دسته‌بندی", "کفش ورزشی"],
["کاربرد", "تمرین والیبال"]
],
colors: ["سفید و آبی", "سفید و قرمز"],
sizes: ["40", "41", "42", "43", "44"]
},

6: {
name: "لباس والیبال 2",
image: "../images/لباس والیبال2.jpg",
price: 1800000,
description: "لباس ورزشی تیمی والیبال",
introduction: [
"این محصول یک لباس ورزشی دیگر از مجموعه پوشاک فروشگاه پرواز است.",
"برای این کالا امکان انتخاب رنگ و سایز در صفحه جزئیات محصول قرار داده شده است."
],
specifications: [
["نوع محصول", "لباس ورزشی"],
["دسته‌بندی", "پوشاک والیبال"],
["کاربرد", "فعالیت ورزشی"]
],
colors: ["آبی", "قرمز", "مشکی"],
sizes: ["S", "M", "L", "XL"]
},

7: {
name: "زانوبند والیبال",
image: "../images/زانوبند والیبال.jpg",
price: 1000000,
description: "زانوبند آتل دار مناسب تمرین و مسابقه",
introduction: [
"زانوبند والیبال از لوازم جانبی مورد استفاده در ورزش والیبال است.",
"این محصول برای پوشش ناحیه زانو هنگام فعالیت ورزشی عرضه شده است."
],
specifications: [
["نوع محصول", "زانوبند ورزشی"],
["دسته‌بندی", "لوازم جانبی والیبال"],
["کاربرد", "فعالیت ورزشی"]
],
colors: ["مشکی"],
sizes: [ "M", "L"]
},

8: {
name: "چسب تیپ",
image: "../images/چسب تیپ.jpg",
price: 500000,
description: "چسب مناسب استفاده ورزشی",
introduction: [
"چسب تیپ یکی از لوازم جانبی موجود در فروشگاه تخصصی والیبال پرواز است.",
"این محصول در گروه تجهیزات جانبی ورزشی قرار می‌گیرد."
],
specifications: [
["نوع محصول", "چسب تیپ"],
["دسته‌بندی", "لوازم جانبی ورزشی"],
["کاربرد", "مصارف ورزشی"]
],
colors: ["آبی", "قرمز", "مشکی" , "بنفش" , "زرد" , "سبز"],
sizes: []
}
};


// ساخت دکمه های کنترل تعداد محصول
function productControlsHTML(item, id, color, size) {

    return `
        <button type="button"
            data-product-action="decrease"
            data-id="${id}"
            data-color="${color}"
            data-size="${size}">−</button>

        <span>${item.qty}</span>

        <button type="button"
            data-product-action="increase"
            data-id="${id}"
            data-color="${color}"
            data-size="${size}">+</button>

        <button type="button"
            class="remove-item"
            data-product-action="remove"
            data-id="${id}"
            data-color="${color}"
            data-size="${size}">حذف</button>
    `;
}


// به روزرسانی دکمه های محصولات
function updateProductControls() {

    const cart = getCart();

    // کارت های صفحه اصلی و صفحه محصولات
    document.querySelectorAll(".products-card, .offer-card")
    .forEach(card => {

        const addButton = card.querySelector(".add-to-cart");

        if (!addButton) return;

        const id = String(card.dataset.id);
        const info = productsData[id];

        if (!info) return;

        const color = info.colors[0] || "";
        const size = info.sizes[0] || "";

        const item = cart.find(item =>
            String(item.id) === id &&
            (item.color || "") === color &&
            (item.size || "") === size
        );

        let controls = card.querySelector(".product-cart-controls");

        if (!controls) {

            controls = document.createElement("div");
            controls.className = "quantity-control product-cart-controls";

            addButton.insertAdjacentElement("afterend", controls);
        }

        addButton.style.display = item ? "none" : "";
        controls.style.display = item ? "flex" : "none";

        controls.innerHTML = item
            ? productControlsHTML(item, id, color, size)
            : "";

    });


    // دکمه صفحه جزئیات محصول
    const detailButton = document.querySelector("#product-add");

    if (detailButton) {

        const id = new URLSearchParams(window.location.search).get("id");

        const colorSelect = document.querySelector("#product-color");
        const sizeSelect = document.querySelector("#product-size");

        // اگر محصول قبلاً در سبد بوده، انتخاب قبلی را نشان بده
        const savedItem = cart.find(item => String(item.id) === id);

        if (savedItem) {

            if (colorSelect && !colorSelect.value) {
                colorSelect.value = savedItem.color || "";
            }

            if (sizeSelect && !sizeSelect.value) {
                sizeSelect.value = savedItem.size || "";
            }

        }

        const color = colorSelect ? colorSelect.value : "";
        const size = sizeSelect ? sizeSelect.value : "";

        const item = cart.find(item =>
            String(item.id) === id &&
            (item.color || "") === color &&
            (item.size || "") === size
        );

        let controls = document.querySelector("#product-detail-controls");

        if (!controls) {

            controls = document.createElement("div");
            controls.id = "product-detail-controls";
            controls.className = "quantity-control product-cart-controls";

            detailButton.insertAdjacentElement("afterend", controls);
        }

        detailButton.style.display = item ? "none" : "";
        controls.style.display = item ? "flex" : "none";

        controls.innerHTML = item
            ? productControlsHTML(item, id, color, size)
            : "";

        if (colorSelect) colorSelect.onchange = updateProductControls;
        if (sizeSelect) sizeSelect.onchange = updateProductControls;

    }

}


// عملکرد دکمه های کنترل تعداد
document.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-product-action]");

    if (!button) return;

    const id = button.dataset.id;
    const color = button.dataset.color || "";
    const size = button.dataset.size || "";
    const action = button.dataset.productAction;

    const cart = getCart();

    const index = cart.findIndex(item =>
        String(item.id) === id &&
        (item.color || "") === color &&
        (item.size || "") === size
    );

    if (index === -1) return;

    if (action === "increase") {
        cart[index].qty++;
    }

    else if (action === "decrease") {

        if (cart[index].qty > 1) {
            cart[index].qty--;
        }

    }

    else if (action === "remove") {
        cart.splice(index, 1);
    }

    saveCart(cart);

    updateCartCount();
    renderCart();
    updateProductControls();

});


function showProductDetails() {

const id = new URLSearchParams(window.location.search).get("id");
const product = productsData[id];

if (!product) return;

document.querySelector("#product-name").textContent = product.name;
document.querySelector("#breadcrumb-name").textContent = product.name;
document.querySelector("#product-short-description").textContent = product.description;
document.querySelector("#product-image").src = product.image;

document.querySelector("#product-price").textContent =
"قیمت: " + product.price.toLocaleString("fa-IR") + " تومان";

// نمایش معرفی اختصاصی محصول
const introduction = document.querySelector(".description-content");

introduction.innerHTML = product.introduction
.map(text => `<p>${text}</p>`)
.join("");


// نمایش مشخصات اختصاصی محصول
const table = document.querySelector(".specifications-table");

let specifications = [...product.specifications];

if (product.colors.length > 0) {
specifications.push(["رنگ‌های قابل انتخاب", product.colors.join("، ")]);
}

if (product.sizes.length > 0) {
specifications.push(["سایزهای قابل انتخاب", product.sizes.join("، ")]);
}

table.innerHTML = `
<tr>
<th>مشخصات</th>
<th>توضیحات</th>
</tr>

${specifications.map(item => `
<tr>
<td>${item[0]}</td>
<td>${item[1]}</td>
</tr>
`).join("")}
`;


function fillOptions(selectId, options) {

const select = document.querySelector(selectId);
const group = select.closest(".option-group");

select.innerHTML = '<option value="">انتخاب کنید</option>';

group.style.display = options.length ? "" : "none";

options.forEach(option => {
const item = document.createElement("option");
item.value = option;
item.textContent = option;
select.appendChild(item);
});
}

fillOptions("#product-color", product.colors);
fillOptions("#product-size", product.sizes);
}

showProductDetails();

const productAddButton = document.querySelector("#product-add");

if (productAddButton) {

productAddButton.addEventListener("click", function () {

const id = new URLSearchParams(window.location.search).get("id");
const productInfo = productsData[id];

if (!productInfo) return;

const color = document.querySelector("#product-color").value;
const size = document.querySelector("#product-size").value;

const quantity = Number(
document.querySelector("#product-quantity").value
);

if (productInfo.colors.length > 0 && !color) {
alert("لطفاً رنگ محصول را انتخاب کنید.");
return;
}

if (productInfo.sizes.length > 0 && !size) {
alert("لطفاً سایز محصول را انتخاب کنید.");
return;
}

if (!Number.isInteger(quantity) || quantity < 1) {
alert("لطفاً تعداد معتبر وارد کنید.");
return;
}

const product = {
id: String(id),
name: productInfo.name,
price: productInfo.price,
image: productInfo.image,
color: color,
size: size,
qty: quantity
};

addToCart(product);
updateProductControls();
  

});

}



function getOrders() {
return JSON.parse(localStorage.getItem("orders")) || [];
}

function saveOrders(orders) {
localStorage.setItem("orders", JSON.stringify(orders));
}


const checkoutForm = document.querySelector(".checkout-form");

if (checkoutForm) {

checkoutForm.addEventListener("submit", function(event) {

event.preventDefault();

const cart = getCart();

if (cart.length === 0) {
alert("سبد خرید شما خالی است.");
window.location.href = "cart.html";
return;
}

const orders = getOrders();

// ساخت کد سفارش شش رقمی
let orderCode;

do {
orderCode = Math.floor(100000 + Math.random() * 900000);
} while (orders.some(order => order.code === orderCode));


// محاسبه مبلغ نهایی
const subtotal = cart.reduce((sum, item) => {
return sum + Number(item.price) * Number(item.qty);
}, 0);

const finalTotal = subtotal;


// ذخیره اطلاعات سفارش
const order = {
code: orderCode,
date: new Date().toISOString(),
items: cart.map(item => ({
name: item.name,
qty: item.qty,
price: item.price,
color: item.color || "",
size: item.size || ""
})),
finalTotal: finalTotal
};

orders.unshift(order);

saveOrders(orders);


// خالی کردن سبد خرید
saveCart([]);

updateCartCount();


// رفتن به صفحه موفقیت
window.location.href = "success.html";

});

}



function renderOrders() {

const container = document.querySelector("#orders-container");
const emptyMessage = document.querySelector("#orders-empty");

if (!container || !emptyMessage) return;

const orders = getOrders();

emptyMessage.hidden = orders.length > 0;

container.innerHTML = orders.map((order, index) => `

<div class="order-card">

<h3>سفارش شماره ${index + 1}</h3>

<table class="orders-table">

<thead>
<tr>
<th>نام محصول</th>
<th>تعداد</th>
</tr>
</thead>

<tbody>

${order.items.map(item => `
<tr>
<td>${item.name}</td>
<td>${item.qty}</td>
</tr>
`).join("")}

</tbody>

</table>

<div class="order-info">

<p>
کد سفارش:
${order.code}
</p>

<p>
تاریخ ثبت:
${new Date(order.date).toLocaleString("fa-IR")}
</p>

<p>
مبلغ نهایی:
${Number(order.finalTotal).toLocaleString("fa-IR")}
تومان
</p>

</div>

</div>

`).join("");

}

renderOrders();

// جستجو و دسته بندی محصولات

let activeCategory = "all";

function filterProducts() {

const cards = document.querySelectorAll(".products-card");

const searchInput = document.querySelector(".search-box input");

if (!cards.length || !searchInput) return;

const searchText = searchInput.value.trim().toLowerCase();

const selectedCategory = activeCategory;

let visibleCount = 0;

cards.forEach(card => {

const productName = card.dataset.name.toLowerCase();

const matchesSearch = productName.includes(searchText);

const matchesCategory =
selectedCategory === "all" ||
card.dataset.category === selectedCategory;

card.hidden = !(matchesSearch && matchesCategory);

if (!card.hidden) {
visibleCount++;
}

});

const noProducts = document.querySelector("#no-products");

if (noProducts) {
noProducts.hidden = visibleCount > 0;
}

}


// جستجو هنگام تایپ
const searchInput = document.querySelector(".search-box input");

if (searchInput) {
searchInput.addEventListener("input", filterProducts);

searchInput.addEventListener("keydown", function(event) {
if (event.key === "Enter") {
filterProducts();
}
});
}


// دکمه جستجو
const searchButton = document.querySelector(".search-box button");

if (searchButton) {
searchButton.addEventListener("click", filterProducts);
}


// اجرای فیلتر هنگام ورود به صفحه
filterProducts();

// فیلتر با دکمه های دسته بندی

document.querySelectorAll(".category-filters .category-btn")
.forEach(button => {

button.addEventListener("click", function() {

activeCategory = button.dataset.category;

document.querySelectorAll(".category-filters .category-btn")
.forEach(btn => btn.classList.remove("active"));

button.classList.add("active");

filterProducts();

});

});


addToCart