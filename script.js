const api_key="f773da369c99f09e4f59d5de9baa7ffb";

async function getWeather()
{
   const city = document.getElementById("cityInput").value;

   document.getElementById("error").textContent="";
   document.getElementById("cityName").textContent="";
   document.getElementById("temp").textContent="";
   document.getElementById("humidity").textContent="";
   document.getElementById("cloud").textContent="";
   document.getElementById("pressure").textContent="";


   if(city==="")
   {
    document.getElementById("error").textContent="Please enter correct city";
    return;
   }

   const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;

   try{
    const response = await fetch(url);

    if(!response.ok)
    {
        throw new Error("City not found.");
    }
   
   const data= await response.json();

   document.getElementById("cityName").textContent=`City : ${data.name}`;

   document.getElementById("temp").textContent=`Temperature : ${data.main.temp} °C`;

   document.getElementById("humidity").textContent= `Humidity : ${data.main.humidity} %`;

   document.getElementById("pressure").textContent = `Pressure : ${data.main.pressure} hPa`;

    document.getElementById("cloud").textContent = `Cloudiness : ${data.clouds.all} % `;



   }
   catch(error){
    document.getElementById("error").textContent= error.message;
   }
}