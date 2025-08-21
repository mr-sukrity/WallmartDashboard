export interface Center {
  id: string;
  location: string;
  stockLevel: number;
  predictedDemand: number;
  status: 'healthy' | 'low' | 'critical';
  categories: {
    groceries: number;
    electronics: number;
    clothing: number;
    pharmacy: number;
  };
}

export interface Notification {
  id: string;
  message: string;
  priority: 'urgent' | 'moderate' | 'low';
  timestamp: string;
  centerId: string;
}

export const centers: Center[] = [
  {
    id: 'WM001',
    location: 'Bentonville, AR',
    stockLevel: 8500,
    predictedDemand: 9200,
    status: 'healthy',
    categories: { groceries: 4200, electronics: 1800, clothing: 1500, pharmacy: 1000 }
  },
  {
    id: 'WM002',
    location: 'Dallas, TX',
    stockLevel: 3200,
    predictedDemand: 7800,
    status: 'critical',
    categories: { groceries: 1500, electronics: 800, clothing: 600, pharmacy: 300 }
  },
  {
    id: 'WM003',
    location: 'Atlanta, GA',
    stockLevel: 6700,
    predictedDemand: 7100,
    status: 'healthy',
    categories: { groceries: 3200, electronics: 1600, clothing: 1200, pharmacy: 700 }
  },
  {
    id: 'WM004',
    location: 'Phoenix, AZ',
    stockLevel: 4100,
    predictedDemand: 6500,
    status: 'low',
    categories: { groceries: 2000, electronics: 900, clothing: 800, pharmacy: 400 }
  },
  {
    id: 'WM005',
    location: 'Chicago, IL',
    stockLevel: 9200,
    predictedDemand: 8800,
    status: 'healthy',
    categories: { groceries: 4500, electronics: 2200, clothing: 1800, pharmacy: 700 }
  },
  {
    id: 'WM006',
    location: 'Miami, FL',
    stockLevel: 2800,
    predictedDemand: 6200,
    status: 'critical',
    categories: { groceries: 1200, electronics: 600, clothing: 700, pharmacy: 300 }
  },
  {
    id: 'WM007',
    location: 'Seattle, WA',
    stockLevel: 7300,
    predictedDemand: 7600,
    status: 'healthy',
    categories: { groceries: 3500, electronics: 1900, clothing: 1200, pharmacy: 700 }
  },
  {
    id: 'WM008',
    location: 'Denver, CO',
    stockLevel: 5100,
    predictedDemand: 6800,
    status: 'low',
    categories: { groceries: 2400, electronics: 1200, clothing: 900, pharmacy: 600 }
  },
  {
    id: 'WM009',
    location: 'Boston, MA',
    stockLevel: 6900,
    predictedDemand: 7200,
    status: 'healthy',
    categories: { groceries: 3300, electronics: 1700, clothing: 1300, pharmacy: 600 }
  },
  {
    id: 'WM010',
    location: 'Las Vegas, NV',
    stockLevel: 3600,
    predictedDemand: 7000,
    status: 'critical',
    categories: { groceries: 1800, electronics: 800, clothing: 600, pharmacy: 400 }
  }
];

export const notifications: Notification[] = [
  {
    id: 'N001',
    message: 'Center #WM002 needs 500 units of Electronics urgently',
    priority: 'urgent',
    timestamp: '2 minutes ago',
    centerId: 'WM002'
  },
  {
    id: 'N002',
    message: 'Center #WM006 running low on Pharmacy supplies',
    priority: 'urgent',
    timestamp: '15 minutes ago',
    centerId: 'WM006'
  },
  {
    id: 'N003',
    message: 'Center #WM010 predicted demand increase of 25%',
    priority: 'moderate',
    timestamp: '1 hour ago',
    centerId: 'WM010'
  },
  {
    id: 'N004',
    message: 'Center #WM004 clothing inventory below threshold',
    priority: 'moderate',
    timestamp: '2 hours ago',
    centerId: 'WM004'
  },
  {
    id: 'N005',
    message: 'Center #WM008 scheduled maintenance reminder',
    priority: 'low',
    timestamp: '3 hours ago',
    centerId: 'WM008'
  }
];

export const dashboardMetrics = {
  totalCenters: 10,
  lowStockAlerts: 5,
  pendingOrders: 23,
  costSavings: 142500
};

export const chartData = {
  stockTrends: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Stock Levels',
        data: [6500, 7200, 6800, 7500, 7100, 6900],
        borderColor: '#0071CE',
        backgroundColor: 'rgba(0, 113, 206, 0.1)',
        tension: 0.4
      },
      {
        label: 'Predicted Demand',
        data: [7000, 7300, 7100, 7600, 7400, 7200],
        borderColor: '#FFC220',
        backgroundColor: 'rgba(255, 194, 32, 0.1)',
        tension: 0.4
      }
    ]
  },
  demandForecast: {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Predicted Demand',
        data: [7200, 7800, 8100, 7900],
        backgroundColor: '#0071CE',
        borderColor: '#004C91',
        borderWidth: 1
      }
    ]
  },
  categoryDistribution: {
    labels: ['Groceries', 'Electronics', 'Clothing', 'Pharmacy'],
    datasets: [
      {
        data: [45, 25, 20, 10],
        backgroundColor: ['#0071CE', '#FFC220', '#00A651', '#FF6B35'],
        borderWidth: 2,
        borderColor: '#fff'
      }
    ]
  }
};