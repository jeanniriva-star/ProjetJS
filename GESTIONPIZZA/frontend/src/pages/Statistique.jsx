import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function StatistiquesPizza() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/statistiques/pizzas')  
      .then(res => {
        if (!res.ok) {
          throw new Error('Erreur lors de la récupération des données');
        }
        return res.json();
      })
      .then(data => {
        const nomPizza = data.map(p => p.pizza);
        const quantite = data.map(p => p.total_vendue);

        setChartData({
          labels: nomPizza,
          datasets: [
            {
              label: 'Quantité vendue',
              data: quantite,
              backgroundColor: 'rgba(255, 99, 132, 0.5)',
              borderColor: 'rgba(255, 99, 132, 1)',
              borderWidth: 1,
            },
          ],
        });
      })
      .catch(err => {
        console.error('Erreur lors du chargement des statistiques:', err);
      });
  }, []);

  const options = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div style={{ maxWidth: 700, margin: 'auto', textAlign: 'center' }}>
      <h2 style={{ color: 'blue' }}>Statistiques des Pizzas les Plus Vendues</h2>
      {chartData ? (
        <Bar data={chartData} options={options} />
      ) : (
        <p>Chargement des données...</p>
      )}
    </div>
  );
}

export default StatistiquesPizza;
