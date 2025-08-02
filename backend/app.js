const express = require('express');
const app = express();

const userRouter = require ( "./routes/userRoutes.js" );


app.set ("view engine", "ejs");



app.use(express.urlencoded({extended: true}));

app.use ("/", userRouter);

app.listen(3000, () =>{
    console.log ("server is running on http://localhost:3000");
});






