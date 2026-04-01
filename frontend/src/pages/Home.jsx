const Home = () => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center px-4 text-center mt-12 mb-24">
      
      {/* 1. The Glowing Status Badge */}
      <div className="mb-8 inline-flex items-center px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 text-sm font-medium transition-colors">
        <span className="flex w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
        StockPulse Phase 2 is Live
      </div>

      {/* 2. The Main Headline with Gradient Text */}
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-gray-900 dark:text-white transition-colors">
        Stop Guessing. <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
          Start Forecasting.
        </span>
      </h1>

      {/* 3. The Subtitle */}
      <p className="max-w-2xl text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 transition-colors">
        The AI-driven inventory management engine designed for scale. 
        Connect your data, predict demand, and never run out of stock again.
      </p>

      {/* 4. The Call-to-Action (CTA) Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <button className="px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-lg transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-1">
          Get Started
        </button>
        <button className="px-8 py-4 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-bold text-lg transition-all border border-gray-200 dark:border-gray-700">
          View Live Demo
        </button>
      </div>

    </div>
  );
};

export default Home;