import { useState, useEffect } from 'react';

const Dashboard = () => {
  // 1. Memory for Top Stats
  const [stats, setStats] = useState({
    total_value: "Loading...",
    active_products: "...",
    accuracy: "...",
    alerts: "..."
  });

  // 2. NEW: Memory for our Database Products (starts as an empty list)
  const [products, setProducts] = useState([]);

  // 3. The Action: Fetch both stats AND products when the page loads
  useEffect(() => {
    // Fetch the Stats
    fetch("http://localhost:8000/api/dashboard-stats")
      .then(response => response.json())
      .then(data => setStats(data))
      .catch(error => console.error("Stats connection failed:", error));

    // NEW: Fetch the Real Database Products!
    fetch("http://localhost:8000/products/")
      .then(response => response.json())
      .then(data => {
        // We take the Python data and save it to React's memory
        setProducts(data);
      })
      .catch(error => console.error("Products connection failed:", error));
  }, []);

  return (
    <div className="flex h-[calc(100vh-4rem)] w-full">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 p-6 hidden md:block">
        <nav className="space-y-2">
          <a href="#" className="block px-4 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold transition-colors">📊 Overview</a>
          <a href="#" className="block px-4 py-3 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium transition-colors">📦 Inventory</a>
          <a href="#" className="block px-4 py-3 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium transition-colors">🤖 AI Forecasts</a>
          <a href="#" className="block px-4 py-3 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium transition-colors">⚙️ Settings</a>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Command Center</h1>
          
          {/* Top Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm transition-all hover:shadow-md">
              <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">Total Inventory Value</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total_value}</p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm transition-all hover:shadow-md">
              <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">Active Products</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.active_products}</p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm transition-all hover:shadow-md">
              <h3 className="text-emerald-500 text-sm font-medium mb-2">Forecast Accuracy</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.accuracy}</p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-red-200 dark:border-red-900/30 shadow-sm transition-all hover:shadow-md">
              <h3 className="text-red-500 text-sm font-medium mb-2">Low Stock Alerts</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.alerts}</p>
            </div>
          </div>

          {/* THE NEW LIVE DATA TABLE */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Live Inventory</h2>
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                + Add Product
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400">
                    <th className="p-4 font-medium">ID</th>
                    <th className="p-4 font-medium">Product Name</th>
                    <th className="p-4 font-medium">Category</th>
                    <th className="p-4 font-medium">Price</th>
                    <th className="p-4 font-medium">Stock Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  
                  {/* THE MAGIC LOOP: This automatically generates a row for every item in your database */}
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-sm text-gray-900 dark:text-gray-300">
                      <td className="p-4 text-gray-500 dark:text-gray-500">#{product.id}</td>
                      <td className="p-4 font-semibold">{product.name}</td>
                      <td className="p-4">
                        <span className="px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs">
                          {product.category}
                        </span>
                      </td>
                      <td className="p-4">${product.price}</td>
                      <td className="p-4">
                        {/* We even added an IF statement to make the badge turn red if stock is low! */}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.current_stock < 10 ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'}`}>
                          {product.current_stock} in stock
                        </span>
                      </td>
                    </tr>
                  ))}

                </tbody>
              </table>
              
              {/* Fallback just in case the database is empty */}
              {products.length === 0 && (
                <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                  Loading your database vault...
                </div>
              )}
            </div>
          </div>
          
        </div>
      </main>

    </div>
  );
};

export default Dashboard;