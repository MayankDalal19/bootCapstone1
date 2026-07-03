import {Link} from "react-router-dom";

import {useContext} from "react";

import {WatchlistContext} from "../Context/WatchlistContext";



export default function WatchlistButton(){



const {watchlist}=useContext(WatchlistContext);



return(


<Link to="/watchlist">


<div

style={{

position:"fixed",

right:"25px",

bottom:"25px",

background:"#f47521",

color:"white",

padding:"15px 25px",

borderRadius:"30px",

fontWeight:"bold",

zIndex:"1000",

cursor:"pointer"

}}


>


❤️ {watchlist.length}


</div>


</Link>


)



}