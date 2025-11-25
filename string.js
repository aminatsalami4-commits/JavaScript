let firstName = "Aminat";
let lastName = "Salami";

// let fullName = "My name is " + firstName + " " + lastName;

let fullName = `My name is ${firstName} ${lastName}`;

console.log(fullName);

let course = "Full Stack";

console.log(course.length);
console.log(course.toUpperCase);
console.log(course.toLowerCase);
console.log(course.includes("f"));

let fruit = "banana"

console.log(fruit.indexOf("f"));

let topic = "JavaScript";

console.log(topic.slice(0, 4));
console.log(topic.slice(4));
console.log(topic.replace("JavaScript", "HTML"));
console.log(topic.replace(/a/g, "i"));

let miracle = "dev "

console.log(miracle.repeat(3));

// OBJECT
let students = {name: "Juliet", age:20, course: "Full Script"};

console.log(students);