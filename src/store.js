import {configureStore} from '@reduxjs/toolkit'
import reducer1 from './slice/todoSlice'
export let store=configureStore({
  reducer:{
    todos:reducer1
  }
})
