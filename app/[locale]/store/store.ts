import { configureStore } from '@reduxjs/toolkit'
import { CounterReducer } from './counterSlice'
import Cart from '../cart/page'
import { cartReducer } from './cartSlice'
import { itemsreducer } from './itemsSlice'

export const Store = configureStore({
  reducer: {
    counter:CounterReducer,
    Cart:cartReducer,
    items:itemsreducer
  }
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof Store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof Store.dispatch