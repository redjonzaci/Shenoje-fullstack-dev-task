import { Navigate } from 'react-router-dom';
import Layout from './Layout.jsx';
import NotesPage from './pages/NotesPage.jsx';
import NotePage from './pages/NotePage.jsx';
import TrashPage from './pages/TrashPage.jsx';
import { ErrorState } from './components/ui.jsx';

// Every view has its own URL. The user id in the path is the "logged in" user.
export const routes = [
  { path: '/', element: <Navigate to="/u/1/notes" replace /> },
  {
    path: '/u/:userId',
    element: <Layout />,
    errorElement: (
      <div className="p-6">
        <ErrorState message="Ndodhi një gabim. Provoni përsëri." />
      </div>
    ),
    children: [
      { index: true, element: <Navigate to="notes" replace /> },
      { path: 'notes', element: <NotesPage mode="own" /> },
      { path: 'notes/:noteId', element: <NotePage /> },
      { path: 'shared', element: <NotesPage mode="shared" /> },
      { path: 'trash', element: <TrashPage /> },
      { path: '*', element: <Navigate to="notes" replace /> },
    ],
  },
  { path: '*', element: <Navigate to="/u/1/notes" replace /> },
];
