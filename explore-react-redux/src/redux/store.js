import {createStore} from "redux";
import {cakeReducer} from "./cakes/cakeReducer.js";

export const store = createStore(cakeReducer);
