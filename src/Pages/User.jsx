import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import "../App.css";


export default function User(){


const [anime,setAnime]=useState([]);



useEffect(()=>{


fetch(
"https://api.jikan.moe/v4/top/anime"
)

.then(res=>res.json())

.then(data=>setAnime(data.data))


},[]);



return(

<div className="container">


<h1>
Anime Collection
</h1>


{

anime.map(el=>(


<div className="card"
key={el.mal_id}>


<img src={el.images.jpg.image_url}/>


<h2>
{el.title}
</h2>


<p>
Episodes : {el.episodes}
</p>


<p>
⭐ {el.score}
</p>


<p>

{el.synopsis?.slice(0,200)}...

</p>


<Link to={`/user/${el.mal_id}`}>

<button>
More Info
</button>


</Link>



</div>


))


}


</div>

)


}