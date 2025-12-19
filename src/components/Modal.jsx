import { createPortal } from "react-dom";

const Modal = ({modalOpen, setModalOpen, children}) => {
return createPortal ( // Create Portal
  <dialog 
  className="backdrop:bg-stone-900/90 p-4 rounded-md shadow-md"
  open={modalOpen}>
    {children}
  <form method="dialog">
    <button onClick={()=> setModalOpen(false)}>Close</button>
  </form>
  </dialog>
, document.getElementById("modal-root")) // with second param
}

export default Modal;