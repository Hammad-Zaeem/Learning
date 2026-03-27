
const TodoModel = require("../models/todo.model");

exports.getTodosService = async () => {
    const todos = await TodoModel.find();
    console.log("Data from API: ", data);



    return todos;
}


exports.getTodoById = async(id) => {
    const todo = await TodoModel.findById(id);

    return todo;
}



exports.addTodoService = async ({title, description}) => {
    
    console.log("Inside addTodoService with data: ", title, description);

    const newTodo = await TodoModel.create({
        title : title,
        description,
    })


    console.log("New Todo from API: ", newTodo);

    return newTodo;
}


exports.editTodoService = async (id, newBody) => {
    const updatedTodo = await TodoModel.findByIdAndUpdate(id, newBody, {
        new : true
    });

    return updatedTodo;
}





//Find, delete, findByIdAndUpdate, update, updateMany, findOnem findByIdm 


// export const getUserById = (id) => {
//     return db.findUserById(id);
// }

