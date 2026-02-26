const express= require("express");
const dotenv= require("dotenv");
const cors= require("cors");
const connectDB = require("./config/db.js");

dotenv.config();
connectDB();

const app= express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend is working");
  });

app.use("/api/patients",require("./routes/patient_routes.js"))
const PORT= process.env.PORT|| 5000;
app.listen(PORT,()=>{
    console.log(`Server running at ${PORT}`);
    
})
