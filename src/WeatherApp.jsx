
import SearchBox from "./SearchBox.jsx";
import InfoBox from "./InfoBox.jsx";
import { useState } from "react";


export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
         city: "Delhi",
         feelslike:0,
          temp:0,
         tempmin:0,
         tempmax:0,
         humidity:0,
         weather:"haze",

    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return(
        <div style = {{textAlign: "center"}}>
            <h2>Weather app by delta</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}