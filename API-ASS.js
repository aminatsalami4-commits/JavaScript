let weatherAPI = document.querySelector(".weatherAPI-container");

const fetchWeathers = async () => {
    try {

        const response = await fetch('https://weatherapi-com.p.rapidapi.com/alerts.json?q=london', {
            method: "GET",
            headers: {
                "X-RapidAPI-Key": "030209839emsh82db205d475ee1dp1f65d3jsnfc9584e18fe5",
                "X-RapidAPI-Host": "weatherapi-com.p.rapidapi.com"
            }
        });
        
        const data = await response.json()
        console.log(data);

        // data.forEach((weather) => {
        //     weatherAPI.innerHTML += `
        //         <div class="weatherAPI-card">
        //             <h3>${weather.location}</h3>
        //             <h4>${weather.alerts}</h4>
        //         </div>
        //     `;
        // })
    }
    
    catch (error) {
        console.error("Error:", error);
    }

}

fetchWeathers();