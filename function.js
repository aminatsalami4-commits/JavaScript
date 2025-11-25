//FUNCTIONS

//how to create a variable
function hello() {
    console.log("hello, welcome to JavaScript");
}

//how to call a function
hello();    //you must call the function in order to execute it

//function with parameter
function greetUser(name) {
    console.log("hello," ,name + "!");
}
greetUser("Megan");

// to add 2 numbers
// function add(a,b){
//     return a+b;
// }
// console.log(add(2,5));

//to calculate the area of a circle
function circle(radius){
    let area = 3.14 * radius **2;
    return area;
}
console.log(circle(5));

//function with default parameter
function greet(name ="Guest"){  //default parameter
    return "Hello, " + name + "!";
}
console.log(greet());   //print the default parameter
console.log(greet("jennifer")); //overrides the default parameter and print the inputed parameter

//FAT ARROW
const add = (a, b) => {
    return a + b;
}
console.log(add(4, 6));

// CALL BACK FUNCTION
let fruits = ["apple", "banana", "watermelon", "guava", "agbalumo"];
    fruits.forEach(function(fruit) {
        console.log(fruit);
})

//another method
fruits.forEach((fruit) => { //forEach is an array method
     console.log(fruit);
})

//map((another array method))
let  juice = fruits.map((fruit) => {
    return fruit + " juice";
})
console.log(juice);

//to filter the fruits that ends with a
let check = fruits.filter((fruit) => {
    return fruit.endsWith("a");
})

console.log(check);

//to print them out in uppercas
let upper = fruits.map((fruit) => {
    return fruit.toUpperCase();
})
console.log(upper);


//reduce
let numbers = [10, 15, 5, 31];

let total = numbers.reduce((add, num) => add + num, 0);
console.log(total);