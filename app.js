/**
 * ЗАВДАННЯ 1: Класи Address та Customer
 * Демонструє композицію класів та роботу з об'єктами.
 */
var Address = /** @class */ (function () {
    function Address(street, city, postalCode) {
        this.street = street;
        this.city = city;
        this.postalCode = postalCode;
    }
    return Address;
}());
var Customer = /** @class */ (function () {
    function Customer(name, age, address) {
        this.name = name;
        this.age = age;
        this.address = address;
    }
    Customer.prototype.displayInfo = function () {
        console.log("--- Інформація про клієнта ---");
        console.log("\u0406\u043C'\u044F: ".concat(this.name));
        console.log("\u0412\u0456\u043A: ".concat(this.age));
        console.log("\u0410\u0434\u0440\u0435\u0441\u0430: \u0432\u0443\u043B. ".concat(this.address.street, ", \u043C. ").concat(this.address.city, ", \u0456\u043D\u0434\u0435\u043A\u0441: ").concat(this.address.postalCode));
        console.log("------------------------------\n");
    };
    return Customer;
}());
// Перевірка Завдання 1
var customerAddress = new Address("Хрещатик, 1", "Київ", "01001");
var client = new Customer("Олександр", 30, customerAddress);
client.displayInfo();
var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle.prototype.calculateArea = function () {
        return this.width * this.height;
    };
    return Rectangle;
}());
var Circle = /** @class */ (function () {
    function Circle(radius) {
        this.radius = radius;
    }
    Circle.prototype.calculateArea = function () {
        // Формула: π * r²
        return Math.PI * Math.pow(this.radius, 2);
    };
    return Circle;
}());
// Перевірка Завдання 2
var myRect = new Rectangle(10, 5);
var myCircle = new Circle(7);
console.log("\u041F\u043B\u043E\u0449\u0430 \u043F\u0440\u044F\u043C\u043E\u043A\u0443\u0442\u043D\u0438\u043A\u0430: ".concat(myRect.calculateArea()));
console.log("\u041F\u043B\u043E\u0449\u0430 \u043A\u043E\u043B\u0430: ".concat(myCircle.calculateArea().toFixed(2), "\n"));
/**
 * ЗАВДАННЯ 3: Клас Store (Магазин)
 * Демонструє роботу з масивами, інкапсуляцію та методи управління даними.
 */
var Store = /** @class */ (function () {
    function Store(name) {
        this.name = name;
        this.products = []; // Приватний масив для зберігання товарів
    }
    // Додавання товару
    Store.prototype.addProduct = function (product) {
        this.products.push(product);
        console.log("\u0422\u043E\u0432\u0430\u0440 \"".concat(product, "\" \u0434\u043E\u0434\u0430\u043D\u043E \u0434\u043E \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0443 \"").concat(this.name, "\"."));
    };
    // Видалення товару за назвою
    Store.prototype.removeProduct = function (productName) {
        var index = this.products.indexOf(productName);
        if (index !== -1) {
            this.products.splice(index, 1);
            console.log("\u0422\u043E\u0432\u0430\u0440 \"".concat(productName, "\" \u0432\u0438\u0434\u0430\u043B\u0435\u043D\u043E \u0437 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0443."));
        }
        else {
            console.log("\u041F\u043E\u043C\u0438\u043B\u043A\u0430: \u0422\u043E\u0432\u0430\u0440 \"".concat(productName, "\" \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E."));
        }
    };
    // Відображення списку товарів
    Store.prototype.displayProducts = function () {
        console.log("--- \u0422\u043E\u0432\u0430\u0440\u0438 \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0456 \"".concat(this.name, "\" ---"));
        if (this.products.length === 0) {
            console.log("Наразі товарів немає.");
        }
        else {
            this.products.forEach(function (item, index) {
                console.log("".concat(index + 1, ". ").concat(item));
            });
        }
        console.log("--------------------------------------\n");
    };
    return Store;
}());
// Перевірка Завдання 3
var myTechStore = new Store("Електроніка+");
myTechStore.addProduct("iPhone 15");
myTechStore.addProduct("MacBook Pro");
myTechStore.addProduct("AirPods");
myTechStore.displayProducts();
myTechStore.removeProduct("iPhone 15");
myTechStore.displayProducts();
