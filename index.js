// const express = require('express'); cjs
import express from 'express'; //mjs import
const app = express(); //app instance

const port = 8888; //port number

//Utility: wrap async route handlers to catch errors
const asyncHandler = fn => (req, res, next) =>
    Promise.resolve(fn(req,res,next)).catch(next);

//Route using asyncHandler
app.get('/data', asyncHandler(async (req, res) =>{
    const data = await fetchFromDatabase(); //may throw
    res.json(data);
}));

//404 handler - place BEFORE error handler
app.use((req,res,next) =>{
    res.status(404).json({
        error: `Route $(req.method) $(req.url) not found`,
    });
});

//Global error-handling middleware (4 params!)
app.use((err,req,res,next) => {
    console.error(err,stack);
    const status = err.status || 500;
    res.status(status).json({
        error: err.message || `Internal Server Error`,
    });
});

//have array of 4 students
const students = [
    {id : 1 , name : "john" , age : 20},
    {id : 2 , name : "jane" , age : 22},
    {id : 3 , name : "bob" , age : 19},
    {id : 4 , name : "alice" , age : 21} 
]
app.get("/students/:name", (request , response)=>{
    const userName = (request.params.name);
    const student = students.find(student => student.name === userName);
    if(student){
        response.status(200).json({
            message : "Student Found",
            data : student
        });
    } else{
        response.status(404).json({
            message : "Student not found",
        })
    }
    // response.status(200).json({
    //     message : "List of students",
    //     data : students.find(student => student.id == request.params.id)
    // })
})

app.get('/', (req, res) => {
    res.send('Hello,World!');
});

app.get("/home" ,(request, response) =>{
    response.send("Welcome to the home page...OLATUNJI YEWANDE ");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

//JavaSCript VS Json data
// const student = {
//     name : "Wuraola",
//     level : "400l"
// }

// const student1 = {
//     "name" : "Esther",
//     "isFemale" : true
// }