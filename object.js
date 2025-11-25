let car = {
    name: "Mercedes Benz",
    model: "4matic",
    price: 20000000,
    color: "silver"
}

console.log(car.name);
console.log(car["color"]);

car.year = 2017;   //add a new property

car.price = 25000000;   //update an existing property

delete car.model;   //deleta a property

console.log(car);

//to print only keys
let property = Object.keys(car);
console.log(property);

//to print only values
let value = Object.values(car);
console.log(value);

//to print out as an array
console.log(Object.entries(car));


//nested objects
let person = {
    name: "Juliet",
    age: 24,
    address: {
        city: "Ojodu Berger",
        state:"Lagos",
        street: "no 2, ABC Street"
    }
}

//to view nested objects
console.log(person.address.city);
console.log(person.address);
console.log(person);