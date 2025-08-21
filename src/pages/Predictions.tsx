import React, { useState } from 'react';
import { Brain, Send, Clock, MapPin, Package, TrendingUp, Search, Filter } from 'lucide-react';
import { products, getProductsByCategory, getProductById, getHistoricalData } from '../data/productData';

const Predictions: React.FC = () => {
  const [formData, setFormData] = useState({
    productId: '',
    centerLocation: '',
    timePeriod: '30'
  });
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);
  const [error, setError] = useState('');

  const filteredProducts = getProductsByCategory(categoryFilter).filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generatePrediction = async () => {
    if (!formData.productId || !formData.centerLocation) {
      setError('Please select a product and center location');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Simulate API call with realistic data
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const selectedProduct = getProductById(formData.productId);
      const historicalData = getHistoricalData(formData.productId, formData.centerLocation);
      
      if (!selectedProduct || !historicalData) {
        throw new Error('Product data not found');
      }

      // Generate realistic prediction based on product characteristics
      const timePeriodDays = parseInt(formData.timePeriod);
      const baseWeeklyDemand = historicalData.averageWeekly;
      const weeklyMultiplier = timePeriodDays / 7;
      
      // Apply various factors for realistic prediction
      const seasonalFactor = selectedProduct.seasonalFactor;
      const popularityFactor = selectedProduct.popularityScore / 100;
      const randomVariation = Math.random() * 0.3 + 0.85; // 85-115% variation
      
      const predictedDemand = Math.floor(
        baseWeeklyDemand * weeklyMultiplier * seasonalFactor * popularityFactor * randomVariation
      );
      
      const currentStock = Math.floor(Math.random() * (predictedDemand * 1.5)) + Math.floor(predictedDemand * 0.3);
      const confidence = Math.floor(Math.random() * 15) + 85;
      
      // Calculate reorder point and safety stock
      const leadTime = 7; // days
      const dailyDemand = predictedDemand / timePeriodDays;
      const reorderPoint = Math.ceil(dailyDemand * leadTime * 1.2); // 20% safety factor
      const safetyStock = Math.ceil(dailyDemand * 3); // 3 days safety stock
      
      setPrediction({
        product: selectedProduct,
        centerLocation: formData.centerLocation,
        timePeriod: formData.timePeriod,
        predictedDemand,
        currentStock,
        confidence,
        historicalData,
        reorderPoint,
        safetyStock,
        recommendation: currentStock < reorderPoint ? 'Restock Required' : 
                       currentStock < predictedDemand ? 'Monitor Closely' : 'Stock Adequate',
        requiredStock: Math.max(0, reorderPoint - currentStock),
        projectedRevenue: Math.floor(predictedDemand * selectedProduct.basePrice),
        stockoutRisk: currentStock < reorderPoint ? 'High' : 
                     currentStock < predictedDemand ? 'Medium' : 'Low',
        factors: [
          `${selectedProduct.category.charAt(0).toUpperCase() + selectedProduct.category.slice(1)} category seasonal trends`,
          `Historical sales pattern: ${historicalData.last30Days} units/month`,
          `Product popularity score: ${selectedProduct.popularityScore}%`,
          `Peak season: ${historicalData.peakSeason}`,
          `Regional demand variations considered`,
          `Supply chain lead time: ${leadTime} days`
        ]
      });
    } catch (err) {
      setError('Failed to generate prediction. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const quickSelectProduct = (productId: string) => {
    setFormData(prev => ({ ...prev, productId }));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">AI Stock Predictions</h1>
        <p className="text-gray-600">Generate intelligent stock forecasts using advanced AI algorithms</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Product Selection */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Product</h2>
          
          {/* Category Filter */}
          <div className="mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">Category</span>
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-walmart-blue focus:border-transparent text-sm"
            >
              <option value="all">All Categories</option>
              <option value="electronics">Electronics</option>
              <option value="groceries">Groceries</option>
              <option value="clothing">Clothing</option>
              <option value="pharmacy">Pharmacy</option>
            </select>
          </div>

          {/* Search */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-walmart-blue focus:border-transparent text-sm"
              />
            </div>
          </div>

          {/* Product List */}
          <div className="max-h-96 overflow-y-auto space-y-2">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => quickSelectProduct(product.id)}
                className={`p-3 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                  formData.productId === product.id
                    ? 'border-walmart-blue bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 text-sm">{product.name}</h3>
                    <div className="flex items-center justify-between mt-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        product.category === 'electronics' ? 'bg-blue-100 text-blue-800' :
                        product.category === 'groceries' ? 'bg-green-100 text-green-800' :
                        product.category === 'clothing' ? 'bg-purple-100 text-purple-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {product.category}
                      </span>
                      <span className="text-sm font-semibold text-gray-900">${product.basePrice}</span>
                    </div>
                    <div className="mt-1 flex items-center">
                      <div className="w-16 h-1.5 bg-gray-200 rounded-full mr-2">
                        <div 
                          className="h-1.5 bg-walmart-blue rounded-full"
                          style={{ width: `${product.popularityScore}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">{product.popularityScore}% popular</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prediction Form */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center mb-6">
            <Brain className="w-6 h-6 text-walmart-blue mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Generate Prediction</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Selected Product
              </label>
              <div className="p-3 bg-gray-50 rounded-lg border">
                {formData.productId ? (
                  <div>
                    <p className="font-medium text-gray-900">{getProductById(formData.productId)?.name}</p>
                    <p className="text-sm text-gray-600">{getProductById(formData.productId)?.category}</p>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No product selected</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Center Location *
              </label>
              <select
                name="centerLocation"
                value={formData.centerLocation}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-walmart-blue focus:border-transparent"
              >
                <option value="">Select Center</option>
                <option value="Bentonville, AR">Bentonville, AR</option>
                <option value="Dallas, TX">Dallas, TX</option>
                <option value="Atlanta, GA">Atlanta, GA</option>
                <option value="Phoenix, AZ">Phoenix, AZ</option>
                <option value="Chicago, IL">Chicago, IL</option>
                <option value="Miami, FL">Miami, FL</option>
                <option value="Seattle, WA">Seattle, WA</option>
                <option value="Denver, CO">Denver, CO</option>
                <option value="Boston, MA">Boston, MA</option>
                <option value="Las Vegas, NV">Las Vegas, NV</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Forecast Period
              </label>
              <select
                name="timePeriod"
                value={formData.timePeriod}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-walmart-blue focus:border-transparent"
              >
                <option value="7">7 days</option>
                <option value="14">14 days</option>
                <option value="30">30 days</option>
                <option value="60">60 days</option>
                <option value="90">90 days</option>
              </select>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <button
              onClick={generatePrediction}
              disabled={isLoading}
              className="w-full bg-walmart-blue hover:bg-walmart-blue-dark text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              ) : (
                <Send className="w-5 h-5 mr-2" />
              )}
              {isLoading ? 'Analyzing...' : 'Predict Stock'}
            </button>
          </div>
        </div>

        {/* Prediction Results */}
        {prediction && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Prediction Results</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <Package className="w-5 h-5 text-walmart-blue mr-2" />
                  <span className="text-sm font-medium text-gray-700">Product</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{prediction.product.name}</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-walmart-blue mr-2" />
                  <span className="text-sm font-medium text-gray-700">Location</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{prediction.centerLocation}</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-walmart-blue mr-2" />
                  <span className="text-sm font-medium text-gray-700">Forecast Period</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{prediction.timePeriod} days</span>
              </div>

              <div className="border-t pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600">Predicted Demand</p>
                    <p className="text-2xl font-bold text-walmart-blue">{prediction.predictedDemand}</p>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <p className="text-sm text-gray-600">Current Stock</p>
                    <p className="text-2xl font-bold text-walmart-yellow">{prediction.currentStock}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600">Projected Revenue</p>
                  <p className="text-lg font-bold text-green-600">${prediction.projectedRevenue.toLocaleString()}</p>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <p className="text-sm text-gray-600">Reorder Point</p>
                  <p className="text-lg font-bold text-purple-600">{prediction.reorderPoint}</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Confidence Level</span>
                <div className="flex items-center">
                  <div className="w-20 h-2 bg-gray-200 rounded-full mr-2">
                    <div 
                      className="h-2 bg-green-500 rounded-full"
                      style={{ width: `${prediction.confidence}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-green-700">{prediction.confidence}%</span>
                </div>
              </div>

              <div className={`p-3 rounded-lg ${
                prediction.stockoutRisk === 'High' ? 'bg-red-50 border border-red-200' :
                prediction.stockoutRisk === 'Medium' ? 'bg-yellow-50 border border-yellow-200' :
                'bg-green-50 border border-green-200'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">Stockout Risk</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    prediction.stockoutRisk === 'High' ? 'bg-red-100 text-red-800' :
                    prediction.stockoutRisk === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {prediction.stockoutRisk}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mt-1">{prediction.recommendation}</p>
                {prediction.requiredStock > 0 && (
                  <p className="text-sm text-gray-700 mt-1">
                    Recommended order: <span className="font-semibold">{prediction.requiredStock} units</span>
                  </p>
                )}
              </div>

              <div className="border-t pt-4">
                <h3 className="text-sm font-medium text-gray-900 mb-2">Analysis Factors</h3>
                <ul className="space-y-1">
                  {prediction.factors.map((factor: string, index: number) => (
                    <li key={index} className="text-sm text-gray-600 flex items-center">
                      <div className="w-1.5 h-1.5 bg-walmart-blue rounded-full mr-2"></div>
                      {factor}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t pt-4">
                <h3 className="text-sm font-medium text-gray-900 mb-2">Historical Performance</h3>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <p className="text-gray-600">Last 30 Days</p>
                    <p className="font-semibold">{prediction.historicalData.last30Days}</p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <p className="text-gray-600">Last 60 Days</p>
                    <p className="font-semibold">{prediction.historicalData.last60Days}</p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <p className="text-gray-600">Last 90 Days</p>
                    <p className="font-semibold">{prediction.historicalData.last90Days}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Accuracy</h3>
          <p className="text-3xl font-bold text-walmart-blue">94.2%</p>
          <p className="text-sm text-gray-500">average prediction accuracy</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Cost Savings</h3>
          <p className="text-3xl font-bold text-green-600">$2.3M</p>
          <p className="text-sm text-gray-500">saved through optimization</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Products Tracked</h3>
          <p className="text-3xl font-bold text-walmart-yellow">{products.length}</p>
          <p className="text-sm text-gray-500">across all categories</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Predictions Made</h3>
          <p className="text-3xl font-bold text-purple-600">1,247</p>
          <p className="text-sm text-gray-500">this month</p>
        </div>
      </div>
    </div>
  );
};

export default Predictions;