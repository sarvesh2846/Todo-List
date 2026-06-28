import { useDispatch, useSelector } from "react-redux";
import AddForm from "./AddForm";
import { deleteTodo, markAsDone } from "../features/todo/todoSlice";

export default function Todo() {
    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();

    const clickHandler = (id) => {
        dispatch(deleteTodo(id));
    };

    const markDone = (id) => {
        dispatch(markAsDone(id));
    };

    return (
        <>
            <h2 style={{ textDecoration: 'underline' }}>TODO LIST APP</h2>
            <AddForm />
            <h3>Todo List</h3>

            <ul>
                {todos.map((todo) =>
                    todo.isDone ? (
                        <li key={todo.id}>
                            <span style={{ textDecoration: "line-through" }}>
                                {todo.task}
                            </span>
                            &nbsp;
                            <button onClick={() => clickHandler(todo.id)}>
                                Delete
                            </button>
                        </li>
                    ) : (
                        <li key={todo.id}>
                            <span>{todo.task}</span>
                            &nbsp;
                            <button onClick={() => clickHandler(todo.id)}>
                                Delete
                            </button>
                            &nbsp;
                            <button onClick={() => markDone(todo.id)}>
                                Mark As Done
                            </button>
                        </li>
                    )
                )}
            </ul>
        </>
    );
}