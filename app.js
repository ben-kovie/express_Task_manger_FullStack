import dotenv from "dotenv"
import express from "express"
import tasksRoute from "./routes/tasksRoute.js"
import { connectDB } from "./db/connect.js"
import {notFound} from "./middleware/not-found.js"
import {globalErrorHandler} from "./middleware/generalErrorHandler.js"

dotenv.config({path: "./.env"})
const app = express()

// middleware

app.use(express.static('./public'));
app.use(express.json());

// routes

app.use('/api/v1/tasks', tasksRoute);

app.use(notFound);
app.use(globalErrorHandler);
const port = process.env.PORT || 5000;


// start

const startServer = async () =>{
  await connectDB()
  app.listen(port, ()=>{
    console.log(`app running on port ${port}`)
  })
}

startServer()
