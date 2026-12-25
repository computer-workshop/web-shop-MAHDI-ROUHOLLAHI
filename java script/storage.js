
function getCart() {
const savedCart = localStorage.getItem("cart");

if (savedCart) {
return JSON.parse(savedCart);
}

// انتقال اطلاعات ذخیره‌شده قبلی
const oldCart = JSON.parse(localStorage.getItem("parvaz_cart")) || [];

const cart = oldCart.map(item => ({
id: item.id,
name: item.name,
price: item.price,
image: item.image,
qty: item.qty || item.quantity || 1
}));

saveCart(cart);
localStorage.removeItem("parvaz_cart");

return cart;
}

function saveCart(cart) {
localStorage.setItem("cart", JSON.stringify(cart));
}

function getOrders() {
    return JSON.parse(localStorage.getItem("orders")) || [];
}

function saveOrders(orders) {
    localStorage.setItem("orders", JSON.stringify(orders));
}
