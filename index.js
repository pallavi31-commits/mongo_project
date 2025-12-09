const mongoose = require('mongoose')
const studentModel = require("./models/student.model1")

// write code to connect with mongoDB
mongoose.connect("mongodb://localhost/be_demodb") //where to connect
const db = mongoose.connection // start the connection with MongoDB (ordering to connect)

db.on("error", ()=>{
    console.log("Error while connecting to DB")
});

db.once("open", ()=>{
    console.log("Connected to MongoDB") //execute when connection is made

    //logic to insert data into db
    init()
})

async function init(){
    //logic to insert data in the db
    const student = {
        name : "Pallavi",
        age : 21,
        email : "govindraopallavi@gmail.com",
        subjects : ["Maths", "English"]
    }

    const std_obj = await studentModel.create(student)
    console.log(std_obj)
}