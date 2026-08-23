import express from 'express'
const app = express();
const PORT = 3000;
 //home route
 app.get('/home', (req,res) => {
    res.send("Welcome to the home page");
 });

 //contact us route
 app.get('/contact-us', (req,res) =>{
    res.send('Contact us');
 });

 //3. About route
 app.get('/about',(req,res) =>{
    res.send('about us');
 });

//listening for request
 app.listen( PORT, () => {
    console.log (`
        server is running on http://localhost:${PORT}`);
 });