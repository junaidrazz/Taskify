const express = require("express") 
const mongoose = require("mongoose")
const dotenv = require("dotenv").config()
const router = require("./routes/task")
const cors = require("cors")

const PORT = process.env.PORT;

const app = express()
app.use(express.json())
app.use(cors())
app.use("/api/tasks", router)


mongoose.connect(process.env.MONGODB_URL)
.then(()=>console.log("mongodb is connected"))

app.get("/", (req, res)=>{
    res.send("Hello!")
})


app.listen(PORT, ()=>console.log("Server runing successfully!"))