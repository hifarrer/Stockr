import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import './App.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function App() {
  const [symbol, setSymbol] = useState('AAPL');
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStockData = async () => {
    setLoading(true);
    setError(null);
    setStockData(null);
    try {
      const response = await fetch(`/api/stock/${symbol}`);
      if (!response.ok) {
        throw new Error('Stock data not found');
      }
      const data = await response.json();
      setStockData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: `${symbol} Stock Price History`,
      },
    },
  };

  const chartData = stockData ? {
    labels: stockData.data.map(d => new Date(d.date).toLocaleDateString()).reverse(),
    datasets: [
      {
        label: `${symbol} Stock Price`,
        data: stockData.data.map(d => d.close).reverse(),
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
      },
    ],
  } : { labels: [], datasets: [] };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Stock Analysis</h1>
        <div className="search-container">
          <input
            type="text"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            placeholder="Enter stock symbol (e.g., AAPL)"
          />
          <button onClick={fetchStockData} disabled={loading}>
            {loading ? 'Loading...' : 'Get Stock Data'}
          </button>
        </div>
        {error && <p className="error">{error}</p>}
        {stockData && (
          <div className="stock-info">
            <h2>{stockData.data[0].symbol}</h2>
            <div className="chart-container">
              <Line options={chartOptions} data={chartData} />
            </div>
            <h3>Latest Data</h3>
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Open</th>
                  <th>High</th>
                  <th>Low</th>
                  <th>Close</th>
                  <th>Volume</th>
                </tr>
              </thead>
              <tbody>
                {stockData.data.slice(0, 5).map((d) => (
                  <tr key={d.date}>
                    <td>{new Date(d.date).toLocaleDateString()}</td>
                    <td>{d.open}</td>
                    <td>{d.high}</td>
                    <td>{d.low}</td>
                    <td>{d.close}</td>
                    <td>{d.volume}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
