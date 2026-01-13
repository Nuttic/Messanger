import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from './routes';
import HomePage from '../../components/pages/home/HomePage';
import SignInPage from '../../components/pages/auth/SignInPage';
import SignUpPage from '../../components/pages/auth/SignUpPage';

export const router = createBrowserRouter([
  {
    children: [{
        path: ROUTES.DEFAULT,
        element: <SignInPage/>
      },
      {
        path: ROUTES.HOME,
        element: <HomePage />,
      },
      {
        path: ROUTES.SIGNIN,
        element: <SignInPage/>,
      },
       {
        path: ROUTES.SIGNUP,
        element: <SignUpPage/>,
      },
    ],
  },
]);
