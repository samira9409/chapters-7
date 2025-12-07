// Student object
let student = { name: "Amina", age: 20, course: "Data Science" };
console.log(student);

// Car object
let car = { brand: "Toyota", model: "Corolla", year: 2020 };
console.log(car);

// Mobile object
let mobile = { company: "Samsung", storage: "128GB", battery: "85%" };
console.log(mobile);

// sausha2
// Employee
function Employee(name, salary, role) {
    this.name = name;
    this.salary = salary;
    this.role = role;
}
let emp = new Employee("Khalid", 500, "Manager");
console.log(emp);

// Product
function Product(productName, price, inStock) {
    this.productName = productName;
    this.price = price;
    this.inStock = inStock;
}
let product = new Product("Laptop", 1200, true);
console.log(product);

// Book
function Book(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
}
let book = new Book("JavaScript Basics", "John Doe", 250);
console.log(book);

// suasha3
// Teacher class
class Teacher {
    constructor() {
        this.name = "Fatima";
        this.subject = "Math";
        this.experience = 5;
    }
}
let teacher = new Teacher();
console.log(teacher);

// BankAccount class
class BankAccount {
    constructor() {
        this.accountNumber = "AC12345";
        this.ownerName = "Abdirahman";
        this.balance = 3000;
    }
}
let account = new BankAccount();
console.log(account);

// Animal class
class Animal {
    constructor() {
        this.type = "Cat";
        this.color = "White";
        this.age = 2;
    }
}
let animal = new Animal();
console.log(animal);

// suasha4
// Laptop
let laptop = { brand: "Dell", ram: "8GB", price: 700 };
console.log(laptop.brand);
laptop.ram = "16GB";
console.log(laptop);

// User profile
let user = { username: "Ali2025", email: "ali@example.com", age: 22 };
console.log(user.email);
user.email = "ali.new@example.com";
console.log(user);

// Hotel room
let room = { roomNumber: 105, price: 50, type: "Single" };
console.log(room.price);
room.price = 40;
console.log(room);

// suasha4
// Car
let hcar = { brand: "Honda", model: "Civic", year: 2019 };
hcar.owner = "Omar";
hcar["last-service-date"] = "2025-01-01";
console.log(hcar);

// Student
let st = { name: "Maryam", grade: "A", school: "Afbaro Academy" };
st.age = 18;
st["favorite-subject"] = "Physics";
console.log(st);

// Shop item
let item = { itemName: "Milk", price: 2, category: "Food" };
item.quantity = 30;
item["discount-percentage"] = 10;
console.log(item);

// suasha6
// Menu
let menu = { burger: 5, pizza: 8, juice: 3 };
for (let i in menu) console.log(i, menu[i]);

// City info
let city = { population: 500000, mayor: "Hassan", area: "200 sq km" };
for (let i in city) console.log(i, city[i]);

// Schedule
let schedule = { math: "8:00 AM", english: "10:00 AM", science: "1:00 PM" };
for (let i in schedule) console.log(i, schedule[i]);

// suasha7
// Movie to JSON
let movie = { title: "Inception", duration: "2h 30m", rating: 9 };
let jsonMovie = JSON.stringify(movie);
console.log(jsonMovie);

// JSON to object
let data = '{"name":"Sara","age":25,"country":"Kenya"}';
let obj = JSON.parse(data);
console.log(obj.name, obj.age, obj.country);

// Weather JSON convert
let weather = { temperature: 32, humidity: "70%", condition: "Sunny" };
let jsonW = JSON.stringify(weather);
let newWeather = JSON.parse(jsonW);
console.log(newWeather);