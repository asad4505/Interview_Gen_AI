require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")
const {resume,selfdes,jd} = require("./src/services/temp")
const {generateInterviewReport} = require("./src/services/ai.service")


connectToDB()

generateInterviewReport({resume,selfdes,jd})


app.listen(3000,()=>{
    console.log("Server is runnig on the port 3000")
})