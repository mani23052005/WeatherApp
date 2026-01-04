//http://api.weatherapi.com/v1/current.json?key=2ed56a3ba93a46f5b28102117260401&q=Mumbai&aqi=no


const temperatureField = document.querySelector(".temp");
const locationField = document.querySelector(".time_location p");
const dateTimeField = document.querySelector(".time_location p");
const weatherField = document.querySelector(".condition p");
const searchField = document.querySelector(".search_area");
const form = document.querySelector('form');

let target = 'Lucknow';

form.addEventListener('submit', searchForLocation);

 

const fetchResults = async (targetLocation) =>{
    let url = `https://api.weatherapi.com/v1/current.json?key=2ed56a3ba93a46f5b28102117260401&q=${targetLocation}&aqi=no`

    const res = await fetch(url);

    const data = await res.json();

    console.log(data);

    let locationName = data.location.name;
    let time = data.location.localtime;

    let temp = data.current.temp_c;

    let condition = data.current.condition.text;

    updateDetails(temp, locationName, time, condition);

}

function updateDetails(temp, locationName ,time , condition){

    //let splitDate = time.split(" ")[0]


    //let splitTime = time.split(" ")[1]

    //let currentDay = getDayName(new Date(splitDate).getDay()) 

    temperatureField.innerText = `${temp}°C`;
    locationField.innerText = locationName;
    dateTimeField.innerText = `${splitDate} - ${currentDay} ${splitTime}`;
    WeatherField.innerText = condition;
   
}  


function searchForLocation(event){
    event.preventDefault();

    target = searchField.value;

    fetchResults(target);

}
fetchResults(target)


function getDayName(number){
    switch(number){
        case 0:
            return 'Sunday';
        case 1:
            return 'Monday';
        case 2:
            return 'Tuesday';
        case 3:
            return 'Wednesday';
        case 4:
            return 'Thursday';
        case 5:
            return 'Friday';
        case 6:
            return 'Saturday';
    }
}