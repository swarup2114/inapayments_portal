import { createPortal } from "react-dom";

const MegaMenuPortal = ({ children }) => {
  return createPortal(children, document.body);
};

export default MegaMenuPortal;
