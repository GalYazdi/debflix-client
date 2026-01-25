import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


interface Props {
    userProfileImage: string;
}

const initialState: Props = {
    userProfileImage: "",
}

export const userImageSlice = createSlice({
    name: "profileImage",
    initialState,
    reducers: {
        setProfileImage: (state, action: PayloadAction<string>) => {
            state.userProfileImage = action.payload
        },
    }
})

export default userImageSlice.reducer
export const {setProfileImage} = userImageSlice.actions