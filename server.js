const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();


const todoRouter = require("./routes/todo.router");



// client -> server -> middleware -> apiEndpoint -> database
// const dummyMiddleware = (req, res, next) => {
//     console.log("Inside dummy middleware");
//     next();

// }



// const dummyRouteMiddleware = (req, res, next) => {
//     console.log("Inside Route dummy middleware");
//     next();
// }


//middleware
app.use(express.json());
// app.use(dummyRouteMiddleware);
// app.use(dummyMiddleware);

app.get('/', async (req, res) => {
    console.log("Request recieved at /")
  

    // res.send("Hello World");
    res.json({
        success: true,
        message: "Hello World"
        
    })
});


app.use("/api/v1/todos", todoRouter);



const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})