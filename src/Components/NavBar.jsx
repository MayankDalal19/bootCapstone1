import {NavLink} from "react-router-dom";
import "../App.css";


export default function NavBar(){


return(

<nav style={{
display:"flex",
justifyContent:"space-around",
padding:"20px",
background:"#181818"
}}>


<NavLink to="/">
Home
</NavLink>


<NavLink to="/about">
About
</NavLink>


<NavLink to="/login">
Login
</NavLink>


<NavLink to="/logout">
Logout
</NavLink>


<NavLink to="/user">
Anime
</NavLink>


</nav>

)


}