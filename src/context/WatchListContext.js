import { createContext } from "react";

const WatchListContext = createContext({
    // keep track of the list as an empty array. If is an object we pass the properties
    watchList: [],
    // add the addMovie function
    addMovie: () => {},
    deleteMovie: () => {},
    toggleWatched: () => {}
})

export default WatchListContext;