import { configureStore } from "@reduxjs/toolkit";
import inputSlice from "./inputSlice";
import iconSlice from "./iconSlice";
import favoriteSlice from "./favoriteSlice";



export const store = configureStore({
  reducer: {
    input: inputSlice,
    icon: iconSlice,
    favorite: favoriteSlice
    }
})