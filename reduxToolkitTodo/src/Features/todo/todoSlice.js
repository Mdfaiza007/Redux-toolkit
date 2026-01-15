import {createSlice, nanoid} from '@reduxjs/toolkit' // nanoid is for unique ids ye sirf unique ids generate krne k liye use hota hai

const initialState = [{ id: 1, text: 'Hello world' }]

export const todoSlice = createSlice({
    name : 'todos',
    initialState,
    reducers: {
        // state is an array of todos here
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload,
            }
            state.push(todo)
        },
        removeTodo: (state, action) => {
            const id = action.payload
            return state.filter((todo) => todo.id !== id)
        },
    },
})

export const {addTodo, removeTodo} = todoSlice.actions
export default todoSlice.reducer