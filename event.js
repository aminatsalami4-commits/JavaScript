

function greet() {
    alert("Welcome to event")
}

//DOM method 0f linking events to html
//-addEventListener
let h1 = document.getElementById("heading");
let btn = document.getElementById("btn");

btn.addEventListener("click", () =>{
    h1.textContent = "I use add event listener"
})

//another way to use addEventListener
//let h1 = document.getElementById("heading");
//let btn = document.getElementById("btn");

//btn.onclick = function(){
     h1.textContent = "I use add event listener"
//}

//-

let form = document.getElementById("form");
form.onsubmit = (e) => {
    e.preventDefault();//to prevent filling the form allover again
    alert("Form Submitted Successfully")
}

