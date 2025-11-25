//to get the current date & time
let now = new Date();
console.log(now);
console.log("Year:", now.getFullYear());
console.log("Month:", now.getMonth());
console.log("Date:", now.getDate());
console.log("Day:", now.getDay());
console.log("Hour:", now.getHours());
console.log("Minute:", now.getMinutes());
console.log("Second:", now.getSeconds());
console.log("Milliseconds:", now.getMilliseconds());

//to get specific date & time
let birthday = new Date(2000, 11, 2)
console.log(birthday)

//to get a particular year
//let now = new Date();
// now.setFullYear(1999);
// console.log(now);

let format = `${now.getDate()}/${now.getMonth() +1}/${now.getFullYear()}`;
console.log(format);

let clock = document.querySelector(".container #clock");

setInterval(function showTime() {
    let time = new Date();

    let hours = time.getHours().toString().padStart(2, "0");
    let minutes = time.getMinutes().toString().padStart(2, "0");
    let seconds = time.getSeconds().toString().padStart(2, "0");
    
    clock.textContent = `${hours}:${minutes}:${seconds}`;
}, 1000)