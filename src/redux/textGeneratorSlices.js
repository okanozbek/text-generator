import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { useSelector } from "react-redux";

const initialState = {
  text: '',
  paragraph: 4,
  type: 'text',
  loading: false,
  error: null,
};

export const fetchText = createAsyncThunk(
  'textGenerator/fetchText',
  async (params) => {
    const { data } = await axios.get(`https://baconipsum.com/api/?type=all-meat&paras=${params.paragraph ?? 4}&format=${params.type ?? 'text'}`);
    return data;
  }
);

export const textGeneratorSlice = createSlice({
  name: "textGenerator",
  initialState,
  reducers: {
    setParagraph: (state, action) => {
      state.paragraph = action.payload;
    },
    setType: (state, action) => {
      state.type = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchText.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchText.fulfilled, (state, action) => {
        state.loading = false;
        state.text = action.payload;
      })
      .addCase(fetchText.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const useFormatType = () => useSelector((state) => state.textGenerator.type);
export const useParagraph = () => useSelector((state) => state.textGenerator.paragraph);
export const useText = () => useSelector((state) => state.textGenerator.text);
export const useLoading = () => useSelector((state) => state.textGenerator.loading);
export const useError = () => useSelector((state) => state.textGenerator.error);

export const { setParagraph, setType } = textGeneratorSlice.actions;

export default textGeneratorSlice.reducer;
