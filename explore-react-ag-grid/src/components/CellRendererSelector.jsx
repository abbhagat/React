import {PushComp} from "./PushComp.jsx";
import {PullComp} from "./PullComp.jsx";

export const CellRendererSelector = (props) => {

  if (props.value === 2000) {
    return {
      component: PushComp
    };
  }

  if (props.value === 2004) {
    return {
      component: PullComp
    };
  }

  return undefined;
};