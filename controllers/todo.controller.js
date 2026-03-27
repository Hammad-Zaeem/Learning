const { successWrapper, errorWrapper } = require("../utils/responseWrapper");
const { getTodosService, getTodoById, addTodoService, editTodoService } = require("../service/todo.service");

exports.getTodos = async (req, res) => {
    try {

        console.log("Request recieved at getTodos");

        const todos = await getTodosService();

        return res.status(200).json(successWrapper(200, "Todos fetched successfully", todos))
    } catch (err) {
        console.log("Error in getTodos controller: ", err);
        return res.status(500).json(errorWrapper(500, err.message || "Internal Server Error"))
    }


}




exports.getTodoById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json(errorWrapper(400, "Id is required"));
        }


        console.log("Request recieved at getTodo by id");

        const todo = await getTodoById(id);

        return res.status(200).json(successWrapper(200, "Todo fetched successfully", todo))
    } catch (err) {
        console.log("Error in getTodos controller: ", err);
        return res.status(500).json(errorWrapper(500, err.message || "Internal Server Error"))
    }


}



exports.addTodo = async (req, res) => {
    try {

        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json(errorWrapper(400, "Title and description are required"));
        }


        const newTodo = await addTodoService({ title, description });

        return res.status(201).json(successWrapper(201, "Todo added successfully", newTodo))

    } catch (err) {
        console.log("Error in addTodo controller: ", err);
        return res.status(500).json(errorWrapper(500, err.message || "Internal Server Error"))
    }
}



exports.editTodo = async (req, res) => {
    try {

        const { title, description } = req.body;
        const { id } = req.params;

        if (!id) {
            return res.status(400).json(errorWrapper(400, "Id is required"));
        }


        const updatedTodo = await editTodoService(id, { title, description });

        return res.status(201).json(successWrapper(201, "Todo updatedTodo successfully", updatedTodo))

    } catch (err) {
        console.log("Error in editTodo controller: ", err);
        return res.status(500).json(errorWrapper(500, err.message || "Internal Server Error"))
    }
}