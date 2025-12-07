import express from 'express'
import nodemailer from 'nodemailer'

const app = express();

app.use(express.urlencoded({extended:false}));

const transporter  =  nodemailer.createTransport({
    auth:{
        user:"dhakadlakshmi67@gmail.com",
        pass:""
    }
})

app.set("view engine" , "ejs");
app.get("/email", (req, resp)=>{
    resp.render("mail");
})

app.post("/send-email", (req, resp)=>{
    console.log(req.body);

    const mailOption={
        from : "dhakadlakshmi67@gmail.com",
        to: "dhakadlakshmi67@gmail.com",
        subject:req.body.subject,
        text:req.body.mail
    }

    transporter.sendMail(mailOption,(error,info)=>{
        if(error){
            req.send("email operation failed, try again")
        } else {
            resp.send("nail send")
        }
    })
    resp.send("email send");
})

app.listen(3200);