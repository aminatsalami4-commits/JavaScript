// let jokeBtn = document.getElementById("btn-joke")

// jokeBtn.onclick = function getJoke() {

//     fetch("http://www.official-joke-api.appspot.com/random_joke")
//     .then(response => response.json())

//     .then(data => {
//         console.log(data.setup);
//         console.log(data.punchline);

//         document.querySelector(".joke").innerHTML = `
//         <h3>Setup: ${data.setup}</h3>
//         <h2>Punchline: ${data.punchline}</h2>
//         `
//     })
//     .catch(error => console.error("Error:", error))
   
// }

// let userImg = document.getElementById("user-img");
// let userName = document.getElementById("user-name");
// let userPhone = document.getElementById("user-phone");
// let userCountry = document.getElementById("user-country");
// let userEmail = document.getElementById("user-email");
// let userBtn = document.getElementById("new-user-btn");
// let card = document.querySelector(".card-container");

// //userBtn.addEventListener("click", getUser);
// //userBtn.onclick = function getUser() {

// async function getUser() {
//     try{
//         const response = await fetch("https://randomuser.me/api?results=10");
//         const data = await response.json();
//         const users =  data.results;
//         console.log(users);

//         // user.forEach((user) => {
//         //     document.querySelector("user-card").append(
//         //         userImg.src = user.picture.large,
//         //         userName.innerText = `${user.name.first} ${user.name.last}`,
//         //         userPhone.innerText = user.phone,
//         //         userCountry.innerText = user.location.country,
//         //         userEmail.innerText = user.email,
//         //     )
//         // })

//         users.forEach((user) => {
//             card.innerHTML +=`
//                 <div class="user-card">
//                     <img id="user-img" src="${user.picture.large}" alt="User photo">
//                     <h2 id="user-name">${user.name.first} ${user.name.last}</h2>
//                     <h3 id="user-phone">${user.phone}</h3>
//                     <p id="user-country">${user.location.country}</p>
//                     <p id="user-email">${user.email}</p>
//                 </div>
//             `
//         });   
//     }

//     catch(error) {
//         console.error("Error:", error);
//     }

// }

// getUser();


// let randomUser = document.getElementById("random-users");

// const fetchUsers = async () => {
//     try {
//         const response = await fetch("https://jsonplaceholder.typicode.com/users");
//         const data = await response.json();
//         const result = data;
//         console.log(result);

//         result.forEach((user) => {
//             randomUser.innerHTML += `
//                 <h3>${user.name}</h3>
//                 <p><strong>Email:</strong> ${user.email}</p>
//                 <p><strong>city:</strong> ${user.address.city}</p>
//             `
//         })
//     }
//     catch(error) {
//         console.error("Error:", error);
//     }
// }

// fetchUsers()


// let dogImg = document.getElementById("dog-img");
// let dogBtn = document.getElementById("dog-btn");

// dogBtn.onclick = async function fetchDog() {
//     try {
//         const response = await fetch("https://dog.ceo/api/breeds/image/random");
//         const data = await response.json();
//         const result = data.message;
//         console.log(result);

//         //to view in browseer, we have to type this
//         dogImg.src = result;
//     }
//     catch(error) {
//         alert("Error fetching dog");
//     }
// };


// let imdb = document.querySelector(".imdb-container");

// const fetchIMDB = async () => {
//     try{
//         const res = await fetch('https://imdb236.p.rapidapi.com/api/imdb/cast/nm0000190/titles', {
//             method: "GET",
//             headers: {
//                 "X-RapidAPI-Key": "030209839emsh82db205d475ee1dp1f65d3jsnfc9584e18fe5",
//                 "X-RapidAPI-Host": "imdb236.p.rapidapi.com"
//             }
//         });
//         const data = await res.json();
//         console.log(data);

//         data.forEach((movie) => {
//             imdb.innerHTML += `
//                 <div class="imdb-card">
//                 <img src="${movie.thumbnails[2].url}" alt="${movie.originalTitle}">
//                 <h3>${movie.originalTitle}</h3>
//                 <h4>Rating: ${movie.averageRating}</h4>
//                 <p>${movie.description}</p>
//             `;
//         })
//     }
//     catch(error) {
//     console.error("Error:", error);
//     }
// }

// fetchIMDB();


let tmdb = document.querySelector(".tmdb-container");
let  poster_url = "http://image.tmdb.org/t/p/w500";

async function fetchMovies()  {
    try{
        const response = await fetch("https://api.themoviedb.org/3/movie/now_playing?api_key=54f64a3f60ba363fcc70a09168bf9e0e")
        
        const data = await response.json();
        const result = data.results;
        console.log(result);

        result.forEach((movie) => {

            tmdb.innerHTML += `
                <div class="tmdb-card" data-aos="zoom-in-right" data-aos-duration="1500">
                    <img src="${poster_url}${movie.poster_path}" alt="${movie.original_title}">
                    <h3>${movie.original_title}</h3>
                    <p>${movie.overview}</p>
                </div>
            `;
        })
    }
    catch(error) {
        console.error("Error:", error);
    }

}

fetchMovies();

var typed = new Typed('#myHeading', {
    strings: ['My name is Aminat', 'I love JavaScript', 'Welcome to the world of coding'],
    typeSpeed: 100, //how fast you want it to type
    backSpeed: 50, //how fast you want it to delete
    backDelay: 2000, //how many seconds to wait before it delete
    loop: true //continue displaying the strings over and over again
})

AOS.init();