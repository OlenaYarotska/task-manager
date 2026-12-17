import Modal from "react-modal";
import { IoMdClose } from "react-icons/io";
import css from './Modal.module.css';


Modal.setAppElement('#root');

export default function ModalWindow({ isOpen, onClose, children }) {
     return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            shouldCloseOnEsc={true}
            shouldCloseOnOverlayClick={true}
            className={css.modal}
            overlayClassName={css.overlay}
        >
            <button className={css.button} onClick={onClose}>
            <IoMdClose className={css.icon}/>
            </button>
            {children}
        </Modal>
        )
};
