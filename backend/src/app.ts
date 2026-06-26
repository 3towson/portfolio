import express from "express"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const app = express();

app.use(express.json())
app.use(cors())

app.get("/", (req,res) =>{
    res.json({message:"Portfolio API is running"})
})

const PORT = process.env.PORT || 4000

app.listen(PORT, () => {
    console.log(`Server running on http:localhost:${PORT}`)
})