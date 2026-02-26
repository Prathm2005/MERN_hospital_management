const express= require("express");
const router= express.Router();
const Patient= require("../models/patient.js");


router.post("/",async(req,res)=>{
    try {
        const patient= await Patient(req.body);
        await patient.save();
        res.json(patient);
    } catch (error) {
        res.status(500).json(message.error);
    }
})

router.get("/",async(req,res)=>{
    try {
        const patient= await Patient.find({});
        res.json(patient);
    } catch (error) {
        res.status(500).json(message.error);
    }
});

router.get("/:id",async(req,res)=>{
    try {
        const patient= await Patient.findById(req.params.id);
        res.json(patient);
    } catch (error) {
        res.status(500).json(message.error);
    }
})
router.put("/:id",async(req,res)=>{
    try {
        const patient = await Patient.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(patient);
    } catch (error) {
        res.status(500).json(message.error);
    }
})

router.delete("/:id", async (req, res) => {
    await Patient.findByIdAndDelete(req.params.id);
    res.json({ message: "Patient Deleted" });
});

module.exports = router;