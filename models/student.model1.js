// define the schema fo students collection to be stored in the db
const mongoose = require("mongoose")

//schema
const studentSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    age : {
        type : Number,
        min : 19
    },
    email : {
        type : String,
        required : true,
        lowercase : true,
        minLength : 10
    },
    subjects : [String],
    createdAt : {
        type : Date,
        immutable : true,
        default :() =>{
            return Date.now()
        }
    }
},{versionKey : false , timestamps : true})

// create corresponding collection in db
module.exports = mongoose.model("Student",studentSchema) //students is name of collection