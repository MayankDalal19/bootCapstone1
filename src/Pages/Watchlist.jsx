import {useContext} from "react";

import {WatchlistContext} from "../Context/WatchlistContext";

import "../App.css";



export default function Watchlist(){



const {

watchlist,

removeFromWatchlist

}=useContext(WatchlistContext);




return(


<div className="container">



<h1>

❤️ My Watchlist

</h1>




{

watchlist.length===0 ?


<h2>

No Anime Added Yet

</h2>



:



watchlist.map((anime)=>(



<div

className="card"

key={anime.mal_id}

>



<img

src={anime.images.jpg.image_url}

alt="anime"

/>




<h2>

{anime.title}

</h2>



<p>

⭐ {anime.score}

</p>




<button

onClick={()=>removeFromWatchlist(anime.mal_id)}

>

Remove

</button>




</div>


))


}



</div>


)



}