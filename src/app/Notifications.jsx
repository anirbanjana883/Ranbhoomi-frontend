import { Toaster } from 'react-hot-toast';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
export default function Notifications() {
  return <>
    <Toaster position="bottom-right" toastOptions={{
      style: {
        background: '#303030',
        color: '#f2f2f2',
        border: '1px solid #474747',
        borderRadius: 8,
        boxShadow: 'none',
        fontSize: 14
      },
      success: {
        iconTheme: {
          primary: '#34d399',
          secondary: '#262626'
        }
      },
      error: {
        iconTheme: {
          primary: '#f87171',
          secondary: '#262626'
        }
      }
    }} />
    <ToastContainer theme="dark" position="bottom-right" toastStyle={{
      backgroundColor: '#303030',
      border: '1px solid #474747',
      boxShadow: 'none'
    }} />
  </>;
}
