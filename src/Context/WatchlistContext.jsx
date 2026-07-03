
import { createContext, useState } from "react";


export const WatchlistContext = createContext();



export default function WatchlistProvider({children}){


const [watchlist,setWatchlist] = useState([]);



const addToWatchlist = (anime)=>{


const alreadyAdded = watchlist.find(
(item)=> item.mal_id === anime.mal_id
);



if(!alreadyAdded){

setWatchlist([...watchlist,anime]);

}


};



const removeFromWatchlist = (id)=>{


setWatchlist(

watchlist.filter(
(item)=> item.mal_id !== id
)

);


};



return(


<WatchlistContext.Provider

value={{

watchlist,

addToWatchlist,

removeFromWatchlist

}}

>


{children}


</WatchlistContext.Provider>


);


}