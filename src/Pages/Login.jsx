import {useContext} from "react";
import {AuthContext} from "../Context/AuthContext";
import "../App.css";


export default function Login(){


const {auth,login,logout}=useContext(AuthContext);



return(

<div className="container">


<div className="card">


<h1>
AnimeVerse Login
</h1>


<p>
Login to access your anime collection.
</p>


<h2>
Status : {auth?"Logged In":"Guest"}
</h2>


<button onClick={login}>
Login
</button>


<br/><br/>


<button onClick={logout}>
Logout
</button>


</div>


</div>


)


}