//FOR LOOP
for (let a = 0; a <= 5; a++) {
   console.log(a); 
}

//to skip by 2
for (let a = 0; a <= 5; a+=2) {
   console.log(a); 
}

//loop "I will be a great developer 10x"
for (let b = 1; b <= 10; b++) {
    console.log("I will be a great developer\n");
}

for(let num = 1; num<=20; num++){
    if (num % 2 === 0){
        console.log(`${num} is an even number\n`)
        // console.log(num + "is an even number")
    }
else{
     console.log(`${num} is an odd number\n`)
}
}

//WHILE LOOP
let count = 1;
while (count <= 10){
    console.log(count, "\n");
    count++;
}

//DO WHILE LOOP
let x = 1;

do{
    console.log(x);
    x++;
}
while(x <= 10);

//FOR IN LOOP
let myself = {
    name: "Aminat",
    tribe: "Yoruba",
    marital_status: "married",
    birth_month: "november",
}
//to print only keys
for(let a in myself){
    console.log(a, "\n");
}

//to  print only values
for(let a in myself){
    console.log(myself[a], "\n");
}

//to print both keys and values
for(let a in myself){
    console.log(a + ":", myself[a], "\n");
}

//FOR OF LOOP
//to loop through a string
let personName = "Joshua";

for (let name of personName){
    console.log(name);
}

//to loop through an array
let fruits = ["orange", "pineapple", "papaya", "grape", "strawberry"];

for(let fruit of fruits){
    console.log(fruit, "\n");
}

//class work
let countries = ["UAE", "Czech Republic", "Switzerland", "Canada", "Australia"];

for(let country of countries){
    console.log(country, "\n");
}