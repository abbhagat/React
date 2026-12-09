import {combineReducers} from "redux";
import {cakeReducer} from "./cakes/cakeReducer.js";
import {iceCreamReducer} from "./icecream/iceCreamReducer.js";

export const rootReducer = combineReducers({
  cake: cakeReducer,
  iceCream: iceCreamReducer
});
