const express=require ("express");
const bodyParser=require('body-parser')
const env=require('dotenv')
 const mongoose=require("mongoose")
 const MovieRoutes=require("./routes/movie.route")
 env.config()

const app=express();



app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())

MovieRoutes(app)

app.get("/",(req,res)=>{
    
     return res.json({
          success:true,
          message:"Fetched home",
     })
})

app.listen(process.env.PORT,async()=>{
     console.log(`server at started on Port ${process.env.PORT}`)
       try{
          await  mongoose.connect(process.env.DB_URL)
          console.log("SucessFully Connectedd")

          // await Movie.create({
          //      name:"Bacchan Pandey",
          //      description:"Comedy Masala Movie",
          //      casts:["Akshay kumar","kriti Sanon","Jaqueline Fernandiz"],
          //      director:"Farhad Samji",
          //      trailerUrl:"http://bacchanpandey/trailers/1",
          //       language:"hindi",
          //       releaseDate:"18-03-2022",
          //       releaseStatus:"RELEASED",

          // })
       }catch(err){
           console.log("Not able to connect mongo",err)
       }
    
     

})

