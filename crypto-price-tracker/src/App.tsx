import React, { useState } from "react";
import { useGetCryptoPriceQuery } from "./features/cryptoApi";

const coins = ["bitcoin", "ethereum", "dogecoin", "solana", "cardano"];

const CryptoTracker: React.FC = () => {
  const [selectedCoin, setSelectedCoin] = useState("bitcoin");

  const { data, error, isLoading } = useGetCryptoPriceQuery({
    coinId: selectedCoin,
  });

  const coinData = data?.[selectedCoin];

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "12px",
        textAlign: "center",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h2>Crypto Price Tracker</h2>

      <select
        value={selectedCoin}
        onChange={(e) => setSelectedCoin(e.target.value)}
        style={{
          padding: "8px",
          borderRadius: "6px",
          fontSize: "16px",
          marginTop: "10px",
        }}
      >
        {coins.map((coin) => (
          <option key={coin} value={coin}>
            {coin.charAt(0).toUpperCase() + coin.slice(1)}
          </option>
        ))}
      </select>

      <div style={{ marginTop: "20px" }}>
        {isLoading && <p>Loading...</p>}
        {error && <p> Error fetching data</p>}

        {coinData && (
          <>
            <h3>{selectedCoin.toUpperCase()}</h3>
            <p>
             <strong>USD Price:</strong> ${coinData.usd.toFixed(2)}
            </p>
            <p
              style={{
                color: coinData.usd_24h_change >= 0 ? "green" : "red",
              }}
            >
               <strong>24h Change:</strong>{" "}
              {coinData.usd_24h_change.toFixed(2)}%
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default CryptoTracker;













 