import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';

import hotImg from "./assets/hotimg.webp";
import coldImg from "./assets/coldimg.jpg";
import rainImg from "./assets/rainimg.jpg";

export default function InfoBox ({ info }) {

  const HOT_URL = hotImg;
  const COLD_URL = coldImg;
  const RAIN_URL = rainImg;
    return (
    
    <div className="InfoBox">
     <div className = "Cardcontainer">     
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? RAIN_URL : info.temp > 16 ? HOT_URL : COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
          {info.humidity > 80 ? <ThunderstormIcon /> : info.temp > 15 ? <SunnyIcon /> : <AcUnitIcon />}
          <hr />
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component = {"span"}>
          <p>Temperature = {info.temp}&deg;C</p>
          <p>Humidity = {info.humidity}m</p>
          <p>Min temp = {info.tempMin}&deg;C</p>
          <p>Max temp = {info.tempMax}&deg;C</p>
          <p>The weather can be described as {info.weather} and feels like {info.feelslike}&deg;C</p>

        </Typography>
      </CardContent>
     </Card>
     </div>
    </div>
    );
}