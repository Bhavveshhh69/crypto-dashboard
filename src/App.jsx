import { useEffect, useState } from "react";
import "./index.css";

const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

export default function App() {
  const [coins, setCoins] = useState([]);
  const [filteredCoins, setFilteredCoins] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // FETCH USING ASYNC/AWAIT
  async function fetchCoinsAsync() {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();

      setCoins(data);
      setFilteredCoins(data);

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  // FETCH USING .THEN (Assignment requirement)
  function fetchCoinsThen() {
    fetch(API_URL)
      .then((response) => response.json())
      .then(() => {
        console.log("Fetched using .then()");
      })
      .catch((error) => console.log(error));
  }

  useEffect(() => {
    fetchCoinsAsync();
    fetchCoinsThen();
  }, []);

  // SEARCH FUNCTION
  function handleSearch() {
    const value = search.toLowerCase();

    const filtered = coins.filter(
      (coin) =>
        coin.name.toLowerCase().includes(value) ||
        coin.symbol.toLowerCase().includes(value)
    );

    setFilteredCoins(filtered);
  }

  // SORT BY MARKET CAP
  function sortByMarketCap() {
    const sorted = [...filteredCoins].sort(
      (a, b) => b.market_cap - a.market_cap
    );

    setFilteredCoins(sorted);
  }

  // SORT BY PERCENTAGE CHANGE
  function sortByPercentage() {
    const sorted = [...filteredCoins].sort(
      (a, b) =>
        b.price_change_percentage_24h - a.price_change_percentage_24h
    );

    setFilteredCoins(sorted);
  }

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">

      {/* TOP BAR */}

      <div className="top-bar">

        <input
          className="search"
          placeholder="Search By Name or Symbol"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="btn" onClick={handleSearch}>
          Search
        </button>

        <button className="btn" onClick={sortByMarketCap}>
          Sort By Mkt Cap
        </button>

        <button className="btn" onClick={sortByPercentage}>
          Sort by percentage
        </button>

      </div>


      {/* TABLE */}

      <div className="table">

        {filteredCoins.map((coin) => (

          <div key={coin.id} className="row">

            {/* COIN COLUMN */}
            <div className="coin">

              <img src={coin.image} alt={coin.name} />

              <div>
                <div className="coin-name">
                  {coin.name}
                </div>

                <div className="coin-symbol">
                  {coin.symbol.toUpperCase()}
                </div>
              </div>

            </div>


            {/* PRICE */}
            <div className="price">
              ${coin.current_price.toLocaleString()}
            </div>


            {/* VOLUME */}
            <div className="volume">
              ${coin.total_volume.toLocaleString()}
            </div>


            {/* PERCENTAGE CHANGE */}
            <div
              className={
                coin.price_change_percentage_24h >= 0
                  ? "percent green"
                  : "percent red"
              }
            >
              {coin.price_change_percentage_24h.toFixed(2)}%
            </div>


            {/* MARKET CAP */}
            <div className="marketcap">
              Mkt Cap: ${coin.market_cap.toLocaleString()}
            </div>


          </div>

        ))}

      </div>

    </div>
  );
}