import {useState, useEffect} from 'react'
import axios from 'axios'


const Stocks = ({ addToWatchlist }) => {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    // fetch stock data from the backend
    const fetchStocks = async () => {
      try {
        let result = await axios.get("http://localhost:5000/api/stocks");
        setStocks(result.data);
      } catch (error) {
        console.log("Error fetching stocks: ", error);
      }
    };
    fetchStocks();
  }, []);


  const getRandomColor = () => {
    const colors = ["#FF0000", "#00FF00"];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  return (
    <div className="App">
      <h1>Stock Market MERN App</h1>
      <h2>Stocks</h2>

      <ul>
        {stocks.map((stock) => (
          <li key={stock.symbol}>
            {stock.company}({stock.symbol}) -{" "}
            <span style={{ color: getRandomColor() }}>
              ${stock.initial_price}
            </span>
            <button onClick={() => addToWatchlist(stock)}>
              Add to My Watchlist
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Stocks