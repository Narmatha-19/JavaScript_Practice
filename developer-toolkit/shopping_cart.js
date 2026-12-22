const products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        stock: 5
    },
    {
        id: 2,
        name: "Mouse",
        price: 500,
        stock: 20
    },
    {
        id: 3,
        name: "Keyboard",
        price: 1500,
        stock: 10
    },
    {
        id: 4,
        name: "Headphones",
        price: 2500,
        stock: 8
    }
];

let cart = [];

function displayProducts() {
    return products.map(product =>
        `${product.name} - ₹${product.price}`
    );
}

console.log(displayProducts());

function addToCart(id) {
    const product = products.find(p => p.id === id);

    if (!product) {
        return "Product not found";
    }

    const existing = cart.find(item => item.id === id);

    if (existing) {
        if (existing.quantity >= product.stock) {
            return "Stock limit reached";
        }

        cart = cart.map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );
    } else {
        if (product.stock <= 0) {
            return "Out of stock";
        }

        cart = [...cart, { ...product, quantity: 1 }];
    }

    return "Product added successfully";
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
}

function calculateTotal() {
    return cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}

console.log("Total Bill:", calculateTotal());

function totalQuantity() {
    return cart.reduce((total, item) =>
        total + item.quantity, 0
    );
}

function updateQuantity(id, quantity) {
    if (!Number.isInteger(quantity) || quantity < 1) {
        return "Invalid quantity";
    }

    const product = products.find(p => p.id === id);

    if (!product || quantity > product.stock) {
        return "Invalid product or insufficient stock";
    }

    cart = cart.map(item =>
        item.id === id
            ? { ...item, quantity: quantity }
            : item
    );
}

const affordableProducts = products.filter(
    product => product.price < 2000
);

console.log(affordableProducts);

const sortedProducts = [...products].sort(
    (a, b) => a.price - b.price
);

console.log(sortedProducts);

const hasAvailableProduct = products.some(
    product => product.stock > 0
);

console.log(hasAvailableProduct);

const allAvailable = cart.every(item =>
    item.quantity <= item.stock
);

console.log(allAvailable);

function searchProduct(keyword) {
    return products.filter(product =>
        product.name.toLowerCase().includes(
            keyword.toLowerCase()
        )
    );
}

console.log(searchProduct("mouse"));

function calculateDiscount() {
    const total = calculateTotal();

    if (total >= 5000) {
        return total * 0.10;
    }

    return 0;
}

function finalBill() {
    return calculateTotal() - calculateDiscount();
}

