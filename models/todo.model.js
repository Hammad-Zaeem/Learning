const mongoose = require("mongoose");


const todoSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true,
        trim : true,
    },

    description : {
        type : String,
        default : ""
    },


    completed : {
        type : Boolean,
        default : false,
    },


    status : {
        type : String,
        enum : ["pending", "in-progress", "completed"],
        default : "pending"
    }


}, {
    timestamps : true
})



module.exports = mongoose.model("todo", todoSchema);