let data = [

  {
    "name": "Toyota Camry",
    "model": "Camry",
    "price" : "$45, 000, 000",
    "description": "Midsize sedan known for reliability and comfortable ride.",
    "image": "https://pictures-nigeria.jijistatic.net/171845271_MzAwLTMwMC1iOTQyNzBlODQ2.webp",
  },

  {
    "name": "Honda Civic",
    "model": "Civic",
    "price" : "$5, 800, 000",
    "description": "Compact car praised for fuel efficiency and sporty handling.",
    "image": "https://pictures-nigeria.jijistatic.net/184232502_MzAwLTQwMC0zYjc3MjBlOTIz.webp",
  },

  {
    "name": "Ford Mustang",
    "model": "Mustang",
    "price" : "$98, 200, 000",
    "description": "Iconic sports coupe delivering powerful performance and classic styling.",
    "image": "https://pictures-nigeria.jijistatic.net/183302204_MzAwLTIxOS03Y2Y2ZGI1MzZh.webp",
  },

  {
    "name": "Tesla Model 3",
    "model": "Model 3",
    "price" : "$90, 700, 000",
    "description": "Electric compact sedan offering impressive range and advanced tech.",
    "image": "https://pictures-nigeria.jijistatic.net/177788164_MzAwLTQwMC03OWZiYzk2OWQ0.webp",
  }

]

//console.log(data[1].title);
let car = document.querySelector(".car");

data.forEach((vehicle) => { //data.map(vehicle) => {
    console.log(vehicle.name, vehicle.price, vehicle.image, vehicle.description);

    
    car.innerHTML += `
    <div class="vehicle">
        <img src=${vehicle.image} alt=${vehicle.model}>
        <h3>${vehicle.name}</h3>
        <h4>${vehicle.price}</h4>
        <p>${vehicle.description}</p>
    </div>
    `
})