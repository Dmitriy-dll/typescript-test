
class Address {
    constructor(
        public street: string,
        public city: string,
        public postalCode: string
    ) {}
}

class Customer {
    constructor(
        public name: string,
        public age: number,
        public address: Address
    ) {}

    displayInfo(): void {
        console.log("--- Інформація про клієнта ---");
        console.log(`Ім'я: ${this.name}`);
        console.log(`Вік: ${this.age}`);
        console.log(`Адреса: вул. ${this.address.street}, м. ${this.address.city}, індекс: ${this.address.postalCode}`);
        console.log("------------------------------\n");
    }
}

const customerAddress = new Address("Хрещатик, 1", "Київ", "01001");
const client = new Customer("Олександр", 30, customerAddress);
client.displayInfo();




interface Shape {
    calculateArea(): number;
}

class Rectangle implements Shape {
    constructor(private width: number, private height: number) {}

    calculateArea(): number {
        return this.width * this.height;
    }
}

class Circle implements Shape {
    constructor(private radius: number) {}

    calculateArea(): number {
        return Math.PI * Math.pow(this.radius, 2);
    }
}


const myRect = new Rectangle(10, 5);
const myCircle = new Circle(7);

console.log(`Площа прямокутника: ${myRect.calculateArea()}`);
console.log(`Площа кола: ${myCircle.calculateArea().toFixed(2)}\n`);




class Store {
    private products: string[] = []; 

    constructor(public name: string) {}


    addProduct(product: string): void {
        this.products.push(product);
        console.log(`Товар "${product}" додано до магазину "${this.name}".`);
    }

    removeProduct(productName: string): void {
        const index = this.products.indexOf(productName);
        if (index !== -1) {
            this.products.splice(index, 1);
            console.log(`Товар "${productName}" видалено з магазину.`);
        } else {
            console.log(`Помилка: Товар "${productName}" не знайдено.`);
        }
    }

    displayProducts(): void {
        console.log(`--- Товари в магазині "${this.name}" ---`);
        if (this.products.length === 0) {
            console.log("Наразі товарів немає.");
        } else {
            this.products.forEach((item, index) => {
                console.log(`${index + 1}. ${item}`);
            });
        }
        console.log("--------------------------------------\n");
    }
}


const myTechStore = new Store("Електроніка+");
myTechStore.addProduct("iPhone 15");
myTechStore.addProduct("MacBook Pro");
myTechStore.addProduct("AirPods");
myTechStore.displayProducts();

myTechStore.removeProduct("iPhone 15");
myTechStore.displayProducts();