let heading = document.getElementById("intro").style.backgroundColor = "red";

let element = document.getElementsByClassName("element");
console.log(element)
//to select a single element with index number in the []
element[1].style.fontSize = "2rem";

//for(info of element) {
 //  info.style.fontSize = "2rem";
//}

Array.from(element).forEach(info => {
    info.style.fontSize = "2rem";
    //info.textContent = "No be juju be this?";
})

// let h3Element = document.getElementsByTagName("h3")
// console.log(h3Element);

let liElement = document.getElementsByTagName("li")

////for(list of liElement) {
Array.from(liElement).forEach(info => {
    info.style.fontSize = "2rem";   //list.style.
    info.style.listStyleType = "none";
    info.style.backgroundColor = "purple";
    info.style.marginTop = "10px";
    info.style.color = "white";
})

//QUERY SELECTOR
//let intro = document.querySelector("#intro") //this selects only the first id with the name intro
//intro.style.color = "white";

//to select all the ids with the name intro, we use
let intro = document.querySelectorAll("#intro")
intro.forEach(all => all.style.color = "blue")

//for paragraph
let p = document.querySelectorAll(".element");
p.forEach(all => all.style.color = "blue")

let div = document.querySelector(".container");
let h2 = document.createElement("h2");

h2.textContent = "This is my second child header";
div.append(h2);



let image = document.getElementById("image");

image.setAttribute("src", "./images/mountain.jfif");

image.removeAttribute("src"); //to remove an image 
image.removeAttribute("alt"); //to remove the alt

//image.setAttribute("src", "./images/mountain.jfif");
//let result = image.getAttribute("src");
//console.log(result)

//innerHTML
let info = document.querySelector(".info");
info.innerHTML = "<h2>DOM is sweet like sugar</h2>";

//value
let input = document.getElementById("name");
let button = document.getElementById("show");
let display = document.getElementById("display");

button.onclick = () => {
    let name = input.value;

    display.innerText = "Hello " + " " + name;
}

let img = document.getElementById("img");
let imgBtn = document.getElementById("imgBtn");

imgBtn.onclick = () => {
   img.setAttribute("src", "./images/mountain.jfif");
}

//imgBtn.addEventListener("click", function(){
  //  img.setAttribute("src", "./images/mountain.jfif");
//})

let title = document.querySelector("#title")
let btn = document.getElementById("btn")

btn.onclick = function(){
    //title.classList.add("highlight");
    //title.classList.add("highlight");
    title.classList.toggle("highlight");
}

let toggleBtn = document.getElementById("toggleBtn");

toggleBtn.onclick = function() {
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        //innerHTML for the icon
        toggleBtn.innerText = "Switch to Light Mode";//"<i class='fa-solid fa-sun'></i>";
    }
    else {
         //innerHTML for the icon
        toggleBtn.innerText = "Switch to Dark Mode";//"<i class='fa-solid fa-moon'></i>";
    }
}
