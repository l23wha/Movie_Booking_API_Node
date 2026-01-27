const MovieController=require('../controllers/movie.controller')

const routes= (app)=>{
    //r0utes fxn take express app 0bject as parameter
      app.post("/mba/api/v1/movies",MovieController.createMovie)
}

module.exports=routes