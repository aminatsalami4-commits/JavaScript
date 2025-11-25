//control statements

//If/Else statement (used for one condition)
let age = 17;

if (age >= 18) {
    console.log("You are an adult");
}
else {
    console.log("You be pikin");
}

//Else/If statement (used for multiple conditions)
let score = 80;

if (score >= 85) {
    console.log("A");
}
else if (score >= 75 && score < 85) {
    console.log("B");
}
else if (score >= 60 && score < 75) {
    console.log("C");
}
else if (score >= 50 && score < 60){
    console.log("D");
}
else{
     console.log("You are a failure");
}

//Nested If statement
let asoebi = true;
let tradition = "Yoruba";

if (tradition === "Yoruba"){
    if (asoebi){
        console.log("Welcome to the party");
    }
    else{
        console.log("Bouncer, do your job!");
    }
}
else{
    console.log("GET OUT!!!");
}


//Switch statement
let day = "Saturday";

switch(day){
    case "Monday":
        console.log("Welcome to class");
        break;
    case "Thursday":
        console.log("See you next week");
        break; 
    case "Friday":
        console.log("T.G.I.F");
        break;
    default:
        console.log("Just another day");
}

//TERNARY OPERATOR( ALternative for if and else statements)
(age >= 18)? console.log("You are an adult") : console.log("You be pikin")


//prompt function
let username = prompt("Enter your username");
let password = prompt("Enter your password");

if (username==="Salaminat" && password==="109109654Ami&") {
    alert("Login successful...");
}
else{
        alert("Invalid credentials, try again!");
}