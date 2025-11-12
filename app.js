import express from "express";
import 'dotenv/config.js';
import bookRoutes from "./routers/BookRoutes.js";
import studentRoutes  from "./routers/StudentRoutes.js";
import cors from "cors";


const app = express();  // init app

let corsOptions = {
    origin: process.env.ORIGIN  //enbale cors to FRONTEND
}

app.use(express.json());  //middleware
app.use(cors(corsOptions)); //middleware

//This is used to log the request on the console
app.use((req, res, next) =>{
    console.log(req.path, req.method);
})

try {
    app.listen(process.env.PORT || 4008, () => {
        console.log(`listening to port:${process.env.PORT || 4008}...`);
    });
} catch(e) {
    console.log(e);
}

app.get('/', async (req, res) =>{
    console.log('test')
    res.status(200).send('test')
})

app.use('/book',bookRoutes);
app.use('/student',studentRoutes);
