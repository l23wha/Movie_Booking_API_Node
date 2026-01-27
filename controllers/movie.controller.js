const { Error } = require("mongoose")
const Movie=require("../models/movie.model")
const createMovie=async(req,res)=>{

    // ye fxn create movie krne ka hai hum esme movie create karege and then humn status code and json pass krege 
       try{
              const movie=await Movie.create(req.body)
           return res.status(201).json({
             sucess:true,
              error:{},
              data:movie,
              message:"Successfully create a new movie",
           }) 
       }catch(err){
           return res.status(500).json({
             sucess:true,
              error:err,
              data:{},
              message:"something went wrong",
           })
       }
}

module.exports={
     createMovie
}