
const router = require("express").Router();
const { getTodos , addTodo} = require("../controllers/todo.controller");



// router.get("/", getTodos);
// router.post("/", addTodo);


router.route("/").get(getTodos).post(addTodo);




module.exports = router;

