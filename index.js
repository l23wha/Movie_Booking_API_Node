const express=require ("express");
const bodyParser=require('body-parser')
const env=require('dotenv')
 const mongoose=require("mongoose")
 env.config()

const app=express();

app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())

app.get("/",(req,res)=>{
    
     return res.json({
          success:true
     })
})

app.listen(process.env.PORT,async()=>{
     console.log(`server at started on Port ${process.env.PORT}`)
       try{
          await  mongoose.connect(process.env.DB_URL)
          console.log("SucessFully Connectedd")
       }catch(err){
           console.log("Not able to connect mongo",err)
       }
    
     

})

