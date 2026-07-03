import {useState,useEffect,useContext} from "react";

import {useParams} from "react-router-dom";

import {WatchlistContext} from "../Context/WatchlistContext";

import "../App.css";



export default function SingleUser(){



const [anime,setAnime]=useState({});


const {userId}=useParams();



const {addToWatchlist}=useContext(WatchlistContext);




useEffect(()=>{


fetch(

`https://api.jikan.moe/v4/anime/${userId}/full`

)

.then(res=>res.json())

.then(data=>{

setAnime(data.data);

})


},[]);




return(


<div className="container">



<h1>

Anime Details

</h1>



<div className="card">



<img

src={anime.images?.jpg.image_url}

alt="anime"

/>




<h2>

{anime.title}

</h2>



<p>

Episodes : {anime.episodes}

</p>


<p>

⭐ Rating : {anime.score}

</p>


<p>

Status : {anime.status}

</p>



<h2>

Genres

</h2>



{

anime.genres?.map((g)=>(


<span

className="tag"

key={g.mal_id}

>


{g.name}


</span>


))

}




<p>

{anime.synopsis}

</p>




<button

onClick={()=>addToWatchlist(anime)}

>

❤️ Add To Watchlist

</button>




</div>



</div>


)


}