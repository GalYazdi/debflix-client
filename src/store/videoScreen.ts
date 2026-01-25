import { createSlice } from "@reduxjs/toolkit"


interface Props {
    displayVideo: boolean
}

const initialState: Props = {
    displayVideo: false
}

const videoScreen = createSlice({
    name: `displayVideo`,
    initialState,
    reducers: {
        toggleVideoScreen(state) {
            state.displayVideo = !state.displayVideo
        }
    }
})

export default videoScreen.reducer
export const {toggleVideoScreen} = videoScreen.actions