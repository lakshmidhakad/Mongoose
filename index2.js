import express from 'express';
import session from 'express-session';

const app = express();


app.set("view engine",'ejs');

app.use(session)({
    secret:'apple'
})

app.use(express.urlencoded({ extended: true }));

app.get("/login",(req,resp)=>{
    resp.render('login');
})

app.post("/profile",(req,resp)=>{

    resp.setHeader('Set-Cookie', 'login=true');
    resp.setHeader('Set-Cookie', 'name='+req.body.name);
    
    resp.render('profile');
})

app.get("/",(req,resp)=>{
   let cookiesData = req.get('cookie');
   cookiesData = cookiesData.split(";")
   cookiesData = cookiesData[1].split("=");
   console.log(cookiesData[i]);

resp.render('home',name=cookiesData[i]);
})

app.listen(3200);