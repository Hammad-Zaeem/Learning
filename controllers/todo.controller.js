const {successWrapper, errorWrapper} = require("../utils/responseWrapper");
const {getTodosService, addTodoService} = require("../service/todo.service");

exports.getTodos = async(req, res) => {
    try {
        
    console.log("Request recieved at getTodos");



    const todos = await getTodosService();




    return res.status(200).json(successWrapper(200, "Todos fetched successfully", todos))
    } catch (err) {
        console.log("Error in getTodos controller: ", err);
        return res.status(500).json(errorWrapper(500, err.message || "Internal Server Error"))
    }


}



exports.addTodo = async (req, res) => {
    try {
        
        const {title, description} = req.body;
      
        if(!title || !description) {
            return res.status(400).json(errorWrapper(400, "Title and description are required"));
        }


        const newTodo = await addTodoService({title, description});

        return res.status(201).json(successWrapper(201, "Todo added successfully", newTodo))

    } catch (err) {
        console.log("Error in addTodo controller: ", err);
        return res.status(500).json(errorWrapper(500, err.message || "Internal Server Error"))
    }
}