// define the schema fo students collection to be stored in the db
const mongoose = require("mongoose")

//schema
const studentSchema = new mongoose.Schema({
    name : String,
    age : Number
})

// create corresponding collection in db
module.exports = mongoose.model("Student",studentSchema) //students is name of collection