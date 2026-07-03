import {Routes,Route} from "react-router-dom";


import Home from "../Pages/Home";

import About from "../Pages/About";

import Login from "../Pages/Login";

import Logout from "../Pages/Logout";

import User from "../Pages/User";

import SingleUser from "../Pages/SingleUser";

import Watchlist from "../Pages/Watchlist";

import PrivateRoute from "../Pages/PrivateRoute";




export default function AllRoutes(){



return(


<Routes>


<Route path="/" element={<Home/>}/>


<Route path="/about" element={<About/>}/>


<Route path="/login" element={<Login/>}/>


<Route path="/logout" element={<Logout/>}/>




<Route

path="/user"

element={


<PrivateRoute>

<User/>

</PrivateRoute>


}

/>



<Route

path="/user/:userId"

element={<SingleUser/>}

/>



<Route

path="/watchlist"

element={<Watchlist/>}

/>



</Routes>



)


}