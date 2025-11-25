// EXAMPLE
// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
    
//     greet() {
//         return `Hi, my name is ${this.name} and I am ${this.age} years old.`
//     }
// }

// let user1 = new Person("Amad", 21);
// console.log(user1.greet());

// CLASS WORK
// class Car {
//     constructor(name, color, year) {
//         this.name = name;
//         this.color = color;
//         this.year = year;
//     }    

//     description() {
//         return `I am ${this.name}, with ${this.color} color and ${this.year} model.`
//     }
// }

// let buyer1 = new Car("Toyota", "silver", 2022);
// console.log(buyer1.description());

//to add 2 numbers
// class MathUtil {
//     static add(x, y) {
//         return x + y;
//     };
// }

// console.log(MathUtil.add(3, 5)); 

// ACCOUNT ILLUSTRATION (ENCAPSULATION)
// class Account {
//     constructor(owner, balance) {
//         this.owner = owner;
//         let _balance = balance; //the underscore will make this balance invisible

//         this.getBalance = () => {
//             return _balance;
//         }

//         this.deposit = (amount) => {
//             if (amount > 0) {
//                 return _balance += amount;
//             }
//         }
        
//         this.withdraw = (amount) => {
//             if (amount < _balance) {
//                 _balance -=amount;
//                 console.log(`${amount} withdrawn successfully`);
//             }
//             else {
//                 console.log(`Insufficient funds`);
//             }
//         }
//     }
// }


// let owner1 = new Account("Alice", 1000000);
// owner1.deposit(100000);
// console.log(owner1.getBalance());
// owner1.withdraw(2000000);
// console.log(owner1.getBalance());
// owner1.withdraw(200000);
// console.log(owner1.getBalance());
// owner1.deposit(100000);
// // console.log(owner1._balance);


class Bank {
    #balance = 0;

    deposit(amount) {
        this.#balance += amount;
    }

    withdraw (amount) {
        if (amount < _balance) {
                    _balance -=amount;
                    console.log(`${amount} withdrawn successfully`);
                }
                else {
                    return `Insufficient funds`;
                }
        }

    getBalance(){
        return this.#balance;
    }
}

let owner2 = new Bank();

owner2.deposit(50000);
console.log(owner2.getBalance());

//ABSTRACTION

class CoffeeMachine {
    start() {
        return "Starting the machine"
    }

    makeCoffee() {
        return "The coffee is brewing"
    }

    serveCoffee() {
        console.log(this.start());
        console.log(this.makeCoffee());
        return "Coffee is ready...."
    }
}

let buyer1 = new CoffeeMachine();
console.log(buyer1.serveCoffee());

//INHERITANCE
// class Pet {
//     eat() {
//         return "This pet is eating";
//     }
// }
// class Dog extends Pet{  //this extends lets the dog inherits the pet class - eat()
//     speak(){
//         return "Woof woof"
//     }
// }

// let pet1 = new Dog();
// console.log(pet1.eat());
// console.log(pet1.speak());

//using inheritance with a class that uses constructor
class Pet {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    eat() {
        return this.name + "is eating";
    }

    introduction() {
        return `${this.name} is a ${this.breed}`;
    }

    speaks() {
        return `${this.name}`;
    }
}

class Dog extends Pet {
    constructor(name, age, breed) {
        super(name, age);
        this.breed = breed;
    }

     speak() {
        return `${super.introduction()} and is ${this.age} years old, ${super.speaks()} barks a lot`;
    }
}

let pet1 = new Dog("Maya", 7, "German-Sherpherd");
console.log(pet1.eat());
console.log(pet1.speak());

//POLYMORPHISM
class OnlinePayment {
    pay() {
        return "You are making a payment"; 
    }
}

class  CreditCardPayment extends OnlinePayment {
    pay() {
        return "You are using online bank transfer method to make payment"; 
    }
}

class USSDPayment extends OnlinePayment {
    pay() {
        return "You are making payment using USSD payment method"; 
    }
}

let payments = [new OnlinePayment(), new CreditCardPayment(), new USSDPayment()];

payments.forEach(function(payment) {
    console.log(payment.pay());
})



