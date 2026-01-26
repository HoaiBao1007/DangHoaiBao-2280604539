// Constructor Product
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Mảng sản phẩm
const products = [
  new Product(1, "iPhone 15 Pro", 35000000, 5, "Phone", true),
  new Product(2, "Samsung Galaxy S24", 28000000, 0, "Phone", true),
  new Product(3, "MacBook Pro M3", 52000000, 3, "Laptop", true),
  new Product(4, "AirPods Pro", 6500000, 10, "Accessories", true),
  new Product(5, "Magic Mouse", 2500000, 0, "Accessories", false),
  new Product(6, "Dell XPS 13", 42000000, 2, "Laptop", true),
];

// Câu 3
function getNamePriceList() {
  return products.map(p => ({ name: p.name, price: p.price }));
}

// Câu 4
function getInStockProducts() {
  return products.filter(p => p.quantity > 0);
}

// Câu 5
function hasExpensiveProduct() {
  return products.some(p => p.price > 30000000);
}

// Câu 6
function areAccessoriesAvailable() {
  return products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable);
}

// Câu 7
function getTotalInventoryValue() {
  return products.reduce((sum, p) => sum + p.price * p.quantity, 0);
}

// Câu 10
function getSellingAndInStockNames() {
  return products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);
}
