import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'
import Notfound from './pages/Notfound'
import Home from './pages/Home'
import Admin from './layouts/Admin'
import UserManager from './pages/UserManager'
import ProductManage from './pages/ProductManage'
import OrderManager from './pages/OrderManager'
import "./App.css"
import Login from './pages/Login'
import ProductDetail from './pages/ProductDetail'
import Home1 from './components/PTIT_CNTT3_IT104_Session25_Exercise01/Home1'
import Contact1 from './components/PTIT_CNTT3_IT104_Session25_Exercise01/Contact1'
import Contact2 from './components/PTIT_CNTT3_IT104_Session25_Exercise02/Contact2'
import Login3 from './components/PTIT_CNTT3_IT104_Session25_Exercise03/Login3'
import Register from './components/PTIT_CNTT3_IT104_Session25_Exercise04/Register'
import NotFound from './components/PTIT_CNTT3_IT104_Session25_Exercise05/NotFound'
import Header from './components/PTIT_CNTT3_IT104_Session25_Exercise06/Header6'
import Product from './components/PTIT_CNTT3_IT104_Session25_Exercise06/Product6'
import Detail from './components/PTIT_CNTT3_IT104_Session25_Exercise06/Detail6'
import Home6 from './components/PTIT_CNTT3_IT104_Session25_Exercise06/Home6'
import HomePage from './components/PTIT_CNTT3_IT104_Session25_Exercise07/HomePage'
import NotFound7 from './components/PTIT_CNTT3_IT104_Session25_Exercise07/NotFound7'
import CustomLink from './components/PTIT_CNTT3_IT104_Session25_Exercise07/CustomLink'
import ListUser from './components/PTIT_CNTT3_IT104_Session25_Exercise08/ListUser'
import UserDetail from './components/PTIT_CNTT3_IT104_Session25_Exercise08/UserDetail'


export default function App() {

  // const routers = createBrowserRouter(
  //   [
  //     {
  //       path:"/",
  //       element:<Home></Home>
  //     },
  //     {
  //       path:"/about",
  //       element:<About></About>
  //     },
  //     {
  //       path:"/contact",
  //       element:<Contact></Contact>
  //     },
  //     {
  //       path:"/admin",
  //       element:<Admin></Admin>,
  //       children:[
  //         {
  //           path:"user",
  //           element:<UserManager></UserManager>
  //         },
  //         {
  //           path:"product",
  //           element:<ProductManage></ProductManage>
  //         },
  //         {
  //           path:"order",
  //           element:<OrderManager></OrderManager>
  //         },
  //         {
  //           path:"product/:id",
  //           element:<ProductDetail></ProductDetail>
  //         },
  //       ]
  //     },
  //     {
  //       path:"/login",
  //       element:<Login></Login>
  //     },
  //     {
  //       path:"*",
  //       element:<Notfound></Notfound>
  //     }
  //   ]
  // )
  const routers = createBrowserRouter(
    [
      {
        // path:"/",
        // element:<Home1></Home1> //Ex01
      },
      {
        path:"/contact1",
        element:<Contact1></Contact1> //Ex01
      },
      // ==========================================================
      {
        path:"/contact2",
        element:<Contact2></Contact2> //Ex02
      },
      // ==========================================================
      {
        path:"/login",
        element:<Login3></Login3> //Ex03
      },
      // ==========================================================
      {
        path:"/register",
        element:<Register></Register> //Ex04
      },
      // ==========================================================
      {
        // path:"*",
        // element:<NotFound></NotFound> //Ex05
      },
      // ==========================================================
      {
        path:"/",
        element:<Header></Header>, //Ex06
        children:[
          {
            path:"/home",
            element:<Home6></Home6> //Ex06
          },
          {
            path:"/product",
            element:<Product></Product> //Ex06
          },
          {
            path:"/detail",
            element:<Detail></Detail> //Ex06
          },
        ]
      },
      // ==========================================================
      {
        path:"/main",
        element:<CustomLink></CustomLink> //Ex07
      },
      {
        path:"/home-page",
        element:<HomePage></HomePage> //Ex07
      },
      {
        path:"*",
        element:<NotFound7></NotFound7> //Ex07
      },
      // ==========================================================
      {
        path:"/list",
        element:<ListUser></ListUser> //Ex08
      },
      {
        path:"/eachProduct/:id",
        element:<UserDetail></UserDetail> //Ex08
      },

    ]
  )

  return (
    <div>
      
      <RouterProvider router={routers}></RouterProvider>

    </div>
  )
}
