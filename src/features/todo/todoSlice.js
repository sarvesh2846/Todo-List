//reducers...
import { createSlice, nanoid } from '@reduxjs/toolkit'

//Intial State
const initialState = {
    todos: [{id:"abc", task: "demo-task", isDone:false}],
};

//Slice with parmeters and Reducer
export const todoSlice = createSlice({
    name:"todo",
    initialState, 
    reducers: { //state, actions
        addTodo : (state, action)=>{
            const newTodo = {
                id : nanoid(),
                task : action.payload,
                isDone : false 
            }
            // [...todos, newTodo] --> no need of this
            state.todos.push(newTodo);
        },

        deleteTodo: (state, action)=>{
            //action.payload
            state.todos = state.todos.filter((todo)=>todo.id != action.payload);
        },

        markAsDone: (state, action) => {
            const todo = state.todos.find(
                todo => todo.id === action.payload
            );

            if (todo) {
            todo.isDone = true;
            }
        },
    },
});

// Action creators are generated for each case reducer function
export const { addTodo, deleteTodo, markAsDone } = todoSlice.actions;

export default todoSlice.reducer;