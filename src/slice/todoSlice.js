import {createSlice} from '@reduxjs/toolkit'
let initialState=[]
let todoSlice=createSlice({
    name:"todo",
    initialState,
    reducers:{
        addTask(state,action){
            return [...state,action.payload]
        },
        deleteTask(state,action){
           
         let fil=state.filter((t)=>t.id!=action.payload)
         return fil
        }
    }
})
export default todoSlice.reducer
export let selectAll=(state)=>state.todos
export let {addTask,deleteTask}=todoSlice.actions