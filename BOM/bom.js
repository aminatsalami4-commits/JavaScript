// confirm("Are you sure?");

// let h1 = document.querySelector("h1")
// let btn = document.getElementById("btn")

// setTimeout(() => {
//     h1.textContent = "Welcome to BOM";
// }, 5000);

// btn.onclick = function() {
//     setTimeout(() => {
//         h1.textContent = "Welcome to BOM";
//     }, 5000);
// }

// let h2 = document.querySelector("h2")

// setTimeout(() => {
//   h2.textContent = "On your mark";
// }, 2000);

// setTimeout(() => {
//   h2.textContent = "Get set";
// }, 4000);

// setTimeout(() => {
//   h2.textContent = "Go";
// }, 6000);

// alert(window.screen.availHeight);
// alert(window.screen.availWidth);

// alert(window.location.href);
// alert(window.location.pathname);
// alert(window.location.hostname);
// alert(window.location.port);

// window.location.href = "http://127.0.0.1:5501/To Do List/index.html";


// let user = {
//     email: "a&b.com",
//     password: "12345"
// }

// let email = prompt("Enter your email address:", "");


//     if (email === user.email) {
//         alert("Enter your password");
//             let password = prompt("Enter your password", "");
//             if (password === user.password) {
//                 alert("Login successful");
//             } else {
//                 alert("Wrong Credentials");
//             }
            
//     } else {
//         alert("Wrong email address");
//     }


    //setItem - to store data 
    localStorage.setItem("username", "Aminat");

// get Item is used to retrieve data for the storage
// let username = localStorage.getItem("username");
// console.log("Welcome " + username);

// //to deleta a data, we use removeItem
// //  localStorage.removeItem("username");

// // clear - to delete all data stored in the local storage
// localStorage.clear();


//to store object/array from the local storage, we use JSON.stringify
let myself = {
    name: "Aminat",
    age: 20,
    skills: ["HTML", "CSS", "JavaSCript"]
};

localStorage.setItem("myself", JSON.stringify(myself)); //it stores the data, myself

//to retrieve object/array from the local storage, we use JSON.parse
let data = JSON.parse(localStorage.getItem("myself"));   //retrieve the above data, myself
console.log(data);                      //print out all the data, myself
console.log(data.name);                 //
console.log(data.skills);
console.log(data.skills[2]);



let input = document.getElementById("name");
let saveBtn = document.getElementById("saveBtn");
let showBtn = document.getElementById("showBtn");
let result = document.getElementById("result");

saveBtn.addEventListener("click", function() {
    let name = input.value.trim();

    if (name === "") {
        alert("Please type a name")
        return;
    }

    localStorage.setItem("name", name);
    alert("Name has been saved.")
    input.value = ""
});

showBtn.onclick = () => {
    let savedName = localStorage.getItem("name");

    if (savedName) {
        result.textContent = `Welcome ${savedName}`
    }
    else {
        result.textContent = "No name found!"
    }
};











