import React, { useState, useEffect } from 'react'
import axios from "axios"

import {
 BrowserRouter as Router,
 Routes,
 Route,
 NavLink
} from "react-router-dom"

import Watchlist from './Watchlist/Watchlist'
import Stocks from './Stocks/Stocks'

import './App.css'



function App() {

	 const [watchlist, setWatchlist] = useState([]);

   const addToWatchlist = async (stock) => {
     try {
       let result = await axios.post(
         "http://localhost:5000/api/watchlist",
         stock
       );
       alert(result.data.message);
       setWatchlist([...watchlist, stock]);
     } catch (error) {
       console.error("Error adding to watchlist: ", error);
     }
   };
 
 

  return (
		<Router>
			<nav>
				<NavLink to="/stocks">Stocks</NavLink>
				<NavLink to="/watchlist">Watchlist</NavLink>
			</nav>
			<Routes>
				<Route
					path="/stocks"
					element={<Stocks addToWatchlist={addToWatchlist} />}
				/>
				<Route
					path="/watchlist"
					element={<Watchlist watchlist={watchlist} />}
				/>
			</Routes>
		</Router>
	);
  
}

export default App
