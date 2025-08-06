import React from "react"
import Navbar from "./components/navbar/Navbar"
import Footer from "./components/footer/footer";
import Home from "./pages/home/home"
import GigsPage from "./pages/gigs/GigsPage";
import Gig from "./pages/gig/gig"
import Add from "./pages/add/Add"
import Orders from "./pages/orders/orders"
import Messages from "./pages/messages/messages"
import Message from "./pages/message/message";
import MyGigs from "./pages/myGigs/myGigs"
import Login from "./pages/login/login";
import Register from "./pages/register/register";
import Reviews from "./components/reviews/Reviews";
import Pay from "./pages/pay/Pay";
import Success from "./pages/Success/Success";
import "./App.scss"
import {
  createBrowserRouter,
  Outlet,
  RouterProvider
} from "react-router-dom"
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'

function App() {
  const queryClient = new QueryClient();
  const Layout = () =>{
    return(
      <div className="app">
      <QueryClientProvider client={queryClient}>
      <Navbar/>
        <Outlet/>
        <Footer/>
      </QueryClientProvider>
        </div>
      
    )
  }

  const router = createBrowserRouter([
    {
      path:'/',
      element : <Layout/>,
      children:[
        {
          path:'/',
          element : <Home/>
        },

        {
          path:'/gigs',
          element : <GigsPage/>
        },
        
        {
          path:'/gig/:id',
          element : <Gig/>
        },
        {
          path:'/orders',
          element : <Orders/>
        },
        {
          path:'/mygigs',
          element : <MyGigs/>
        },
        {
          path:'/review',
          element : <Reviews/>
        },
        {
          path:'/add',
          element : <Add/>
        },
        {
          path:'/messages',
          element : <Messages/>
        },
        {
          path:'/message/:id',
          element : <Message/>
        },
         {
          path:'/Login',
          element : <Login/>
        },
         {
          path:'/Register',
          element : <Register/>
        },
        {
          path:'/Pay/:id',
          element : <Pay/>
        },
        {
          path:'/Success',
          element : <Success/>
        },
      ]
    }
  ])

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
