const { Schema, model, Types  } = require("mongoose")
const Movie=require("../models/movie.model");
const movieService=require("../services/movie.service");
   const responseBody={
        err:{},
        data:{},
        message:"Something went wrong, can not process the request",
        sucess:false,
   }
   const sucessResponseBody={
        err:{},
        data:{},
        message:"sucessfully process the request",
        sucess:true,
   }
const createMovie=async(req,res)=>{

     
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
           });
       }
}
  const deleteMovie=async(req,res)=>{
       try{
           const response=await Movie.deleteOne({
                _id:req.params.movieId
           });
           return res.status(200).json({
               sucess:true,
               error:{},
               message:"Sucessfully deleted the Movie",
               data:response
           });  
       }catch(err){
               console.log(err);
                return res.status(500).json({
                 sucess:false,
                 error:err,
                 message:'Something went wrong, can not process the request',
                 data:[]
             });
               
       }
  } 


 const getMovie=async(req,res)=>{
       try{
          const response =await movieService.getMovieById(req.params.movieId);
               if (response.err) {
                     responseBody.err=response.err;
                       return res.status(response.code).json(response.body);
               }
                sucessResponseBody.data=response;
                
               
           return res.status(200).json(sucessResponseBody);

       } catch(err){
             console.log(err);
             return res.status(500).json(responseBody);  
       }
 } 

module.exports={
     createMovie,
     deleteMovie,
     getMovie,

}