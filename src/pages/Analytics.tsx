import React from 'react';
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { TrendingUp, TrendingDown, BarChart3, Activity } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Analytics: React.FC = () => {
  const inventoryTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Stock Levels',
        data: [6500, 7200, 6800, 7500, 7100, 6900, 7300, 7600, 7200, 6800, 7000, 7400],
        borderColor: '#0071CE',
        backgroundColor: 'rgba(0, 113, 206, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Demand',
        data: [7000, 7300, 7100, 7600, 7400, 7200, 7500, 7800, 7300, 7100, 7200, 7600],
        borderColor: '#FFC220',
        backgroundColor: 'rgba(255, 194, 32, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const categoryPerformanceData = {
    labels: ['Groceries', 'Electronics', 'Clothing', 'Pharmacy', 'Home & Garden', 'Sports'],
    datasets: [
      {
        label: 'Sales Volume',
        data: [12000, 8500, 6200, 4800, 3600, 2900],
        backgroundColor: ['#0071CE', '#FFC220', '#00A651', '#FF6B35', '#8B5A8C', '#D2691E'],
        borderColor: '#fff',
        borderWidth: 2
      }
    ]
  };

  const regionComparisonData = {
    labels: ['North', 'South', 'East', 'West', 'Central'],
    datasets: [
      {
        label: 'Stock Efficiency',
        data: [85, 92, 78, 88, 90],
        backgroundColor: '#0071CE',
        borderColor: '#004C91',
        borderWidth: 1
      },
      {
        label: 'Demand Fulfillment',
        data: [88, 85, 82, 91, 87],
        backgroundColor: '#FFC220',
        borderColor: '#CC9900',
        borderWidth: 1
      }
    ]
  };

  const supplyChainData = {
    labels: ['Suppliers', 'Warehouses', 'Distribution', 'Retail'],
    datasets: [
      {
        data: [25, 35, 20, 20],
        backgroundColor: ['#0071CE', '#FFC220', '#00A651', '#FF6B35'],
        borderColor: '#fff',
        borderWidth: 3
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600">Advanced inventory insights and predictive analysis</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Inventory Turnover</p>
              <p className="text-2xl font-bold text-gray-900">4.2x</p>
            </div>
            <Activity className="w-8 h-8 text-walmart-blue" />
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+0.3</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Fill Rate</p>
              <p className="text-2xl font-bold text-gray-900">96.8%</p>
            </div>
            <BarChart3 className="w-8 h-8 text-walmart-yellow" />
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+1.2%</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Stockout Rate</p>
              <p className="text-2xl font-bold text-gray-900">3.2%</p>
            </div>
            <TrendingDown className="w-8 h-8 text-red-500" />
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">-0.8%</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Forecast Accuracy</p>
              <p className="text-2xl font-bold text-gray-900">89.5%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
          <div className="mt-2 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+2.1%</span>
          </div>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory Trends (12 Months)</h3>
          <div className="h-80">
            <Line data={inventoryTrendData} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Performance</h3>
          <div className="h-80">
            <Bar data={categoryPerformanceData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Secondary Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Regional Comparison</h3>
          <div className="h-64">
            <Bar data={regionComparisonData} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Supply Chain Distribution</h3>
          <div className="h-64">
            <Doughnut data={supplyChainData} options={pieOptions} />
          </div>
        </div>
      </div>

      {/* Insights Panel */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-medium text-blue-900">Stock Optimization</h4>
            <p className="text-sm text-blue-700 mt-1">Electronics category shows 15% higher demand than forecasted. Consider increasing stock levels.</p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <h4 className="font-medium text-yellow-900">Seasonal Trend</h4>
            <p className="text-sm text-yellow-700 mt-1">Clothing inventory should be increased by 20% for upcoming season based on historical data.</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h4 className="font-medium text-green-900">Cost Efficiency</h4>
            <p className="text-sm text-green-700 mt-1">West region shows highest efficiency with 91% demand fulfillment rate.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;