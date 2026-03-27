
const router = require("express").Router();
const { getTodos , getTodoById,addTodo, editTodo} = require("../controllers/todo.controller");



router.get("/", getTodos);
router.get("/:id", getTodoById);

router.post("/", addTodo);
router.patch("/:id", editTodo);

// router.route("/").get(getTodos).post(addTodo);




module.exports = router;

