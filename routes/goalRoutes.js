
const express = require("express");
const router = express.Router();

const Goal = require("../models/goalModel");
const auth = require("../middleware/authMiddleware");

router.post("/",auth,async(req,res)=>{

const goal = new Goal({
title:req.body.title,
user:req.user
});

await goal.save();

res.json(goal);

});

router.get("/",auth,async(req,res)=>{

const goals = await Goal.find({user:req.user});

res.json(goals);

});

router.put("/:id",auth,async(req,res)=>{

await Goal.findByIdAndUpdate(req.params.id,{
completed:req.body.completed
});

res.json({message:"Goal updated"});

});

router.delete("/:id",auth,async(req,res)=>{

await Goal.findByIdAndDelete(req.params.id);

res.json({message:"Goal deleted"});

});

module.exports = router;
