import { createSlice } from "@reduxjs/toolkit";

interface Props {
  modalOpen: boolean;
}

const initialState: Props = {
  modalOpen: false,
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    toggleModal(state) {
      state.modalOpen = !state.modalOpen;
    },
 
  },
});

export const { toggleModal } = modalSlice.actions;
export default modalSlice.reducer;
