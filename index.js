import express from 'express';      
import path from 'path';

const app = express();
const port = 3000;
const d=new Date();
let day=d.getDay();
let dayType="Weekday";
let activity="go to work";
if(day===0 || day===6 ){
    dayType="Weekend";
    activity="have fun";
}

app.get("/",(req,res)=>{
    res.render("index.ejs",{day:dayType, activity:activity});   
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});