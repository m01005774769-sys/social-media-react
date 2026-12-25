import { createBrowserRouter, createHashRouter, RouterProvider } from "react-router-dom"
import Layout from "./component/layout/Layout"
import Home from "./features/home/Home"
import Profile from "./profile/Profile"
import {ToastContainer} from 'react-toastify'
import Feed from "./feed/Feed"
import Notification from "./notification/Notification"
import ProtectRouter from "./component/ui/ProtectRouter"
import MainRouting from "./component/ui/MainRouting"
import PostDetails from "./features/posts/postDetails/PostDetails"



export default function App() {
 const routers =  createHashRouter([
  {path:'/', element: <MainRouting><Home></Home></MainRouting>},
  {path:'/', element: <Layout></Layout>, children:[
    
    {path:'profile/:id', element:<ProtectRouter><Profile></Profile></ProtectRouter>},
    {path:'feed', element:<ProtectRouter><Feed></Feed></ProtectRouter>},
    {path:'notification', element:<ProtectRouter><Notification></Notification></ProtectRouter>},
    {path:'PostDetails/:id', element:<ProtectRouter><PostDetails></PostDetails></ProtectRouter>},
   

  ] },
  
 ])
  return (
    <div>
      <ToastContainer autoClose={3000}></ToastContainer>   
      <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
