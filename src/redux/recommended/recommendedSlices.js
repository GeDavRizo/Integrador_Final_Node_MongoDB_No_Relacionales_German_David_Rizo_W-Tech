/*
  Descripción: Archivo fuente del proyecto recommendedSlices.
  Funciones:
    - selectRecommended
  Requiere:
    - Módulos locales del proyecto
    - Redux Toolkit
*/

import { createSlice } from "@reduxjs/toolkit";
import { products } from "../../data";
import { pickRandomProducts } from "../../utils/pickRandomProducts";

const initialState = {
  source: products,
  items: pickRandomProducts(products, 6),
};

const recommendedSlice = createSlice({
  name: "recommended",
  initialState,
  reducers: {
    setRecommendedSource: (state, action) => {
      state.source = action.payload;
      state.items = pickRandomProducts(action.payload, 6);
    },
    randomRecommended: (state) => {
      state.items = pickRandomProducts(state.source, 6);
    },
  },
});

export const { setRecommendedSource, randomRecommended } =
  recommendedSlice.actions;
export const selectRecommended = (state) => state.recommended.items;
export default recommendedSlice.reducer;
