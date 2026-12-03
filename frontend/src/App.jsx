import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { ToastProvider } from './toast.jsx';
import { routes } from './routes.jsx';

const router = createBrowserRouter(routes);

export default function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  );
}
