import { combineReducers } from "@reduxjs/toolkit";
import modalReducer from "@/store/modalSlice";
import actorFormReducer from "@/store/ActorFormSlice"
import likesReducer from "@/store/likesSlice"
import userImageReducer from "@/store/userImageSlice"
import videoScreenReducer from "@/store/videoScreen"



export const rootReducer = combineReducers({
  modal: modalReducer,
  actorForm: actorFormReducer,
  likes: likesReducer,
  userImage: userImageReducer,
  videoScreen: videoScreenReducer
});
