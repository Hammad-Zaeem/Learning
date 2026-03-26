


exports.getTodosService = async () => {
    console.log("Inside getTodosService");
    
    
    const dummyTodos = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await dummyTodos.json();
    console.log("Data from API: ", data);



    return data;
}




exports.addTodoService = async (data) => {
    
    console.log("Inside addTodoService with data: ", data);


    const newTodoResponse = await fetch("https://jsonplaceholder.typicode.com/todos", {
        method : "POST",
        headers : {
            'Content-Type' : 'application/json'
        },
        body : JSON.stringify(data)
    });

    const newTodo = await newTodoResponse.json();
    console.log("New Todo from API: ", newTodo);

    return newTodo;
}




// export const getUserById = (id) => {
//     return db.findUserById(id);
// }

