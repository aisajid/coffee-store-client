import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import AddCoffee from './components/AddCoffee.jsx';
import UpdateCoffee from './components/UpdateCoffee.jsx';

import SignUp from './components/SignUp.jsx';
import SignIn from './components/SignIn.jsx';


import AuthProvider from './providers/AuthProvider.jsx';
import Users from './components/Users.jsx';

let router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    loader: () => fetch('https://coffee-store-server-three-indol.vercel.app/coffee')

  },
  {
    path: "/addCoffee",
    Component: AddCoffee
  },
  {
    path: "/updateCoffee/:id",
    Component: UpdateCoffee,
    loader: ({ params }) => fetch(`https://coffee-store-server-three-indol.vercel.app/coffee/${params.id}`)
  },
  {
    path: "/signup",
    Component: SignUp,
  },
  {
    path: "/signin",
    Component: SignIn,
  },
  {
    path: "/users",
    Component: Users,
    loader: ()=>fetch('https://coffee-store-server-three-indol.vercel.app/user')
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
