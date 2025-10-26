import { ToastContainer as ToastifyContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ToastContainer = () => <ToastifyContainer position="top-right" autoClose={3000} />;
export default ToastContainer;
