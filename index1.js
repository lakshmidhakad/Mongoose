import express from 'express';
import multer from 'multer';

const app = express();
const storage = multer.diskStorage({
    destination:function(req,file,cb){
        cb(null, 'upload')
    },
    filename:function(req,file,cb){
        cb(null, file.originalname)
    },
})

const upload = multer({storage});

app.get("/",(req,resp)=>{
    resp.send(`
        <form action='/upload' method="post" enctype="multipart/form-data">
        <input type="file"  name= "my file" />
        <button>Upload File</button>
        </form>
        `)
})

app.post("/upload",upload.single('my file'),(req,resp)=>{
    resp.send({
        message:"file uploaded",
        info:req.file
    })
})

app.listen(3200);





// import express from 'express';
// import cors from 'cors'
// const app = express();

// app.use(cors());
// app.get("/", (req,resp)=>{
//     resp.send({ 
//         "name": "lakshmi",
//         "email":"laksh@gmail.com",
//         "age": 12,
//         "id": 1
//    })
// })

// app.listen(3200);