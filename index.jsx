import React, { useState } from 'react';
import { Calculator, TrendingUp, AlertTriangle, Link, Check, Twitter, Search, Calculator as CalculatorIcon, Plus, Upload, Users, Globe, Tag, ExternalLink, Menu, Edit3, Trash2, X, Lock, LogIn, Trophy, Award, RefreshCw, CheckCircle } from 'lucide-react';

// Nansen Point Checker Component
const NansenChecker = ({ onNavigateHome }) => {
  const [address, setAddress] = useState('');
  const [network, setNetwork] = useState('evm');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('nansen'); // 'nansen' or 'other'
  const [leaderboard, setLeaderboard] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch leaderboard data
  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('https://app.nansen.ai/api/points-leaderboard');
      const data = await response.json();
      setLeaderboard(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      setError('Failed to fetch leaderboard data');
    }
  };

  // Initial fetch and set up auto-refresh
  React.useEffect(() => {
    fetchLeaderboard();
    const interval = setInterval(fetchLeaderboard, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const handleCheck = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Find user in leaderboard
      const user = leaderboard.find(item => 
        item.address.toLowerCase() === address.toLowerCase()
      );

      if (user) {
        setResult(user);
      } else {
        setError('Address not found in leaderboard');
      }
    } catch (err) {
      setError('Error searching for address');
    } finally {
      setLoading(false);
    }
  };

  const formatAddress = (addr) => {
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-emerald-950 text-white p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-6">
          <button
            onClick={onNavigateHome}
            className="text-emerald-400 hover:text-emerald-300 text-sm mb-2 block w-full text-left"
          >
            ← Back to Tools
          </button>
          <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-800 rounded-full mb-4">
            <Search className="w-6 h-6 text-emerald-100" />
          </div>
          <h1 className="text-2xl font-bold text-emerald-100 mb-2">Airdrop Point Checker</h1>
          <p className="text-emerald-300 text-sm">Check your points and eligibility for upcoming airdrops</p>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-gray-800/50 rounded-xl p-1 mb-6">
          <button
            onClick={() => setActiveTab('nansen')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'nansen'
                ? 'bg-emerald-700 text-white'
                : 'text-emerald-200 hover:bg-gray-700'
            }`}
          >
            Nansen Points
          </button>
          <button
            onClick={() => setActiveTab('other')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'other'
                ? 'bg-emerald-700 text-white'
                : 'text-emerald-200 hover:bg-gray-700'
            }`}
          >
            Other Checkers
          </button>
        </div>

        {/* Nansen Points Checker */}
        {activeTab === 'nansen' && (
          <div className="space-y-6">
            {/* Checker Card */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-emerald-800/30 p-6">
              <form onSubmit={handleCheck} className="space-y-4">
                {/* Network Selector */}
                <div>
                  <label className="block text-sm font-medium text-emerald-200 mb-2">
                    Select Network
                  </label>
                  <select
                    value={network}
                    onChange={(e) => setNetwork(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                  >
                    <option value="evm">EVM (Ethereum, BSC, Polygon, etc.)</option>
                    <option value="solana">Solana</option>
                  </select>
                </div>

                {/* Address Input */}
                <div>
                  <label className="block text-sm font-medium text-emerald-200 mb-2">
                    Wallet Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                    placeholder={network === 'evm' ? '0x...' : 'So...'}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Checking...
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      Check Points
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Results */}
            {error && (
              <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl p-4">
                <div className="flex items-start">
                  <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 mr-2 flex-shrink-0" />
                  <p className="text-amber-200">{error}</p>
                </div>
              </div>
            )}

            {result && (
              <div className="bg-gradient-to-r from-emerald-900/50 to-emerald-800/30 rounded-2xl p-6 border border-emerald-700/50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-emerald-300">Your Nansen Points</span>
                  <Trophy className="w-5 h-5 text-emerald-400" />
                </div>
                
                <div className="text-3xl font-bold text-emerald-100 mb-2">
                  {result.points.toLocaleString()}
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="bg-gray-800/30 rounded-lg p-3">
                    <div className="text-xs text-emerald-400">Rank</div>
                    <div className="text-emerald-100">#{result.rank}</div>
                  </div>
                  <div className="bg-gray-800/30 rounded-lg p-3">
                    <div className="text-xs text-emerald-400">Tier</div>
                    <div className="text-emerald-100">{result.tier}</div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-emerald-700/50">
                  <div className="text-xs text-emerald-400">
                    Address: {formatAddress(address)}
                  </div>
                </div>
              </div>
            )}

            {/* Auto-refresh indicator */}
            <div className="text-center">
              <p className="text-xs text-emerald-400">
                <RefreshCw className="w-4 h-4 inline mr-1 animate-spin" />
                Auto-refreshing every 30 seconds | Last updated: {lastUpdated}
              </p>
            </div>

            {/* Disclaimer */}
            <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl p-4">
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 mr-2 flex-shrink-0" />
                <p className="text-xs text-amber-200">
                  <strong>Disclaimer:</strong> Data is fetched directly from Nansen's API. Points and rankings are updated automatically every 30 seconds.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Other Checkers */}
        {activeTab === 'other' && (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-emerald-800/30 p-6">
            <h2 className="text-lg font-semibold text-emerald-100 mb-4">Other Airdrop Checkers</h2>
            <div className="space-y-3">
              <div className="bg-gray-700/50 rounded-xl p-4 border border-emerald-700/30">
                <h3 className="font-semibold text-emerald-100 text-sm">Coming Soon</h3>
                <p className="text-xs text-emerald-300 mt-1">More airdrop eligibility checkers will be added soon.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Home Component
const Home = ({ onNavigateToCalculator, onNavigateToNansenChecker, airdrops }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredAirdrops = selectedCategory === 'all' 
    ? airdrops 
    : airdrops.filter(airdrop => airdrop.category === selectedCategory);

  const handleAirdropClick = (airdrop) => {
    if (airdrop.externalLink) {
      window.open(airdrop.externalLink, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-emerald-950 text-white p-4">
      <div className="max-w-md mx-auto pt-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-emerald-100 mb-4">DEX Airdrop Tools</h1>
          <p className="text-emerald-300">Discover and calculate your airdrop potential</p>
        </div>

        <div className="space-y-4 mb-8">
          <div
            onClick={onNavigateToCalculator}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-emerald-800/30 p-6 cursor-pointer hover:bg-gray-800/70 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-800 rounded-xl flex items-center justify-center">
                <CalculatorIcon className="w-6 h-6 text-emerald-100" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-emerald-100">DEX Points Calculator</h2>
                <p className="text-sm text-emerald-300">Estimate your potential airdrop rewards</p>
              </div>
            </div>
          </div>

          <div
            onClick={onNavigateToNansenChecker}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-emerald-800/30 p-6 cursor-pointer hover:bg-gray-800/70 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-800 rounded-xl flex items-center justify-center">
                <Search className="w-6 h-6 text-amber-100" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-amber-100">Airdrop Point Checker</h2>
                <p className="text-sm text-amber-300">Check your points and eligibility for airdrops</p>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-gray-700 text-emerald-100 hover:bg-gray-600'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSelectedCategory('dex')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'dex'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-gray-700 text-emerald-100 hover:bg-gray-600'
              }`}
            >
              DEX
            </button>
            <button
              onClick={() => setSelectedCategory('points')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'points'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-gray-700 text-emerald-100 hover:bg-gray-600'
              }`}
            >
              Points
            </button>
            <button
              onClick={() => setSelectedCategory('testnet')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'testnet'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-gray-700 text-emerald-100 hover:bg-gray-600'
              }`}
            >
              Testnet
            </button>
            <button
              onClick={() => setSelectedCategory('retro')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'retro'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-gray-700 text-emerald-100 hover:bg-gray-600'
              }`}
            >
              Retro
            </button>
            <button
              onClick={() => setSelectedCategory('chain')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'chain'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-gray-700 text-emerald-100 hover:bg-gray-600'
              }`}
            >
              Chain
            </button>
          </div>
        </div>

        {/* Airdrops List */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-emerald-100 mb-4">Available Airdrops</h2>
          {filteredAirdrops.length === 0 ? (
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-emerald-800/30 p-6 text-center">
              <p className="text-emerald-300">No airdrops found in this category.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredAirdrops.map((airdrop, index) => (
                <div 
                  key={airdrop.id || index} 
                  className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-emerald-800/30 p-4 cursor-pointer hover:bg-gray-800/70 transition-colors"
                  onClick={() => handleAirdropClick(airdrop)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden">
                        <img 
                          src={airdrop.logo} 
                          alt={airdrop.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-emerald-100 text-sm">{airdrop.name}</h3>
                        <span className="text-xs text-emerald-300">{airdrop.category}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-emerald-400">{airdrop.status}</div>
                      <ExternalLink className="w-4 h-4 text-emerald-400 mt-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs text-amber-400/80">
            <strong>Risk Warning:</strong> All tools provided for educational purposes only. Always do your own research and never invest more than you can afford to lose.
          </p>
        </div>
      </div>
    </div>
  );
};

// Calculator Component
const CalculatorPage = ({ onNavigateHome }) => {
  const [selectedProject, setSelectedProject] = useState('extended');
  const [fdv, setFdv] = useState('1'); // $1B in billions
  const [points, setPoints] = useState('100');
  const [airdropPercentage, setAirdropPercentage] = useState('5'); // 5%
  const [totalPointsPool, setTotalPointsPool] = useState('1000000'); // 1M total points

  const projects = [
    { 
      id: 'lighter', 
      name: 'Lighter', 
      logo: 'https://framerusercontent.com/images/k22lnUP5Ao1xIheAoknaPGmdjXk.svg?width=64&height=64' 
    },
    { 
      id: 'extended', 
      name: 'Extended', 
      logo: 'https://i.ibb.co.com/3ydQbRX3/Icon-with-background-400x400.png' 
    },
    { 
      id: 'pacific', 
      name: 'Pacifica', 
      logo: 'https://i.ibb.co.com/MyYts5Ft/Cyan-Logo-Dark-Background.png' 
    },
    { 
      id: 'reya', 
      name: 'Reya', 
      logo: 'https://cdn.prod.website-files.com/66b5e4e47712e879f0c5ef1b/686bcf104a9c1d2d2c69c5da_r.svg' 
    },
    { 
      id: 'paradex', 
      name: 'Paradex', 
      logo: 'https://placehold.co/64x64/000000/FFFFFF?text=P' 
    },
  ];

  // Convert billions to actual number for calculation
  const fdvInDollars = parseFloat(fdv) * 1000000000; // billions to dollars
  const totalAirdropValue = (fdvInDollars * parseFloat(airdropPercentage)) / 100;
  const estimatedValue = totalAirdropValue * (parseFloat(points) / parseFloat(totalPointsPool));
  const yourSharePercentage = (parseFloat(points) / parseFloat(totalPointsPool)) * 100;

  const handleOpenTwitter = () => {
    window.open('https://x.com/faceless_yap', '_blank');
  };

  const handleOpenReferral = () => {
    window.open('https://app.extended.exchange/join/YAPS', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-emerald-950 text-white p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-6">
          <button
            onClick={onNavigateHome}
            className="text-emerald-400 hover:text-emerald-300 text-sm mb-2 block w-full text-left"
          >
            ← Back to Tools
          </button>
          <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-800 rounded-full mb-4">
            <Calculator className="w-6 h-6 text-emerald-100" />
          </div>
          <h1 className="text-2xl font-bold text-emerald-100 mb-2">DEX Airdrop Points Calculator</h1>
          <p className="text-emerald-300 text-sm">Estimate your potential airdrop rewards</p>
        </div>

        {/* Twitter Profile with Custom Avatar */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-emerald-800/30 p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
              <img 
                src="https://pbs.twimg.com/profile_images/1920268450758582272/bfo9vhB1_400x400.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-emerald-100 text-sm">Follow @faceless_yap</h3>
              <p className="text-xs text-emerald-300">Crypto Airdrop Tips & Strategies</p>
            </div>
            <button
              onClick={handleOpenTwitter}
              className="flex items-center justify-center w-8 h-8 bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors"
            >
              <Twitter className="w-4 h-4 text-emerald-100" />
            </button>
          </div>
        </div>

        {/* Project Selector - Grid Layout */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-emerald-800/30 p-6 mb-6">
          <label className="block text-sm font-medium text-emerald-200 mb-3">
            Select Exchange
          </label>
          <div className="grid grid-cols-3 gap-3">
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project.id)}
                className={`relative flex flex-col items-center justify-center p-4 rounded-xl cursor-pointer transition-all ${
                  selectedProject === project.id
                    ? 'bg-emerald-700/50 border-2 border-emerald-400'
                    : 'bg-gray-700/50 border border-gray-600 hover:bg-gray-700/70'
                }`}
              >
                {/* Radio button */}
                <div className={`absolute top-2 right-2 w-4 h-4 rounded-full border ${
                  selectedProject === project.id
                    ? 'border-emerald-400 bg-emerald-400'
                    : 'border-gray-400'
                }`}>
                  {selectedProject === project.id && (
                    <Check className="w-3 h-3 text-emerald-900 absolute top-0.5 left-0.5" />
                  )}
                </div>
                
                {/* Logo */}
                <div className="w-10 h-10 mb-2">
                  <img 
                    src={project.logo} 
                    alt={project.name} 
                    className="w-full h-full object-contain"
                  />
                </div>
                
                {/* Name */}
                <div className="text-xs font-medium text-emerald-100 text-center mb-2">
                  {project.name}
                </div>
                
                {/* Trade Button */}
                <button className="bg-emerald-600 hover:bg-emerald-500 text-xs px-3 py-1 rounded-full transition-colors">
                  Trade
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Calculator Card */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-emerald-800/30 p-6 mb-6">
          <div className="space-y-4">
            {/* FDV Input */}
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">
                Expected FDV at Launch (in Billion $)
              </label>
              <input
                type="number"
                value={fdv}
                onChange={(e) => setFdv(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100 text-lg"
                placeholder="1"
                step="0.1"
              />
              <p className="text-xs text-emerald-400 mt-1">Enter FDV in billions (e.g., 1 for $1B)</p>
            </div>

            {/* Points Input */}
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">
                Total Points Earned
              </label>
              <input
                type="number"
                value={points}
                onChange={(e) => setPoints(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100 text-lg"
                placeholder="100"
                step="0.01"
              />
              <p className="text-xs text-emerald-400 mt-1">Use decimals for precise points (e.g., 100.5)</p>
            </div>

            {/* Total Points Pool Input */}
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">
                Total Points Pool
              </label>
              <input
                type="number"
                value={totalPointsPool}
                onChange={(e) => setTotalPointsPool(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100 text-lg"
                placeholder="1000000"
                step="0.01"
              />
              <p className="text-xs text-emerald-400 mt-1">Total points distributed (e.g., 1000000 for 1M)</p>
            </div>

            {/* Airdrop Percentage Input */}
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">
                Airdrop Percentage (%)
              </label>
              <input
                type="number"
                value={airdropPercentage}
                onChange={(e) => setAirdropPercentage(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100 text-lg"
                placeholder="5"
                min="0"
                max="100"
                step="0.01"
              />
              <p className="text-xs text-emerald-400 mt-1">Use decimals for precise percentage (e.g., 0.5)</p>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-gradient-to-r from-emerald-900/50 to-emerald-800/30 rounded-2xl p-6 mb-6 border border-emerald-700/50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-emerald-300">Your Estimated Value</span>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-bold text-emerald-100 mb-2">
            ${estimatedValue.toLocaleString('en-US', { maximumFractionDigits: 2 })}
          </div>
          <div className="text-sm text-emerald-300">
            Based on {parseFloat(points).toLocaleString()} points • {projects.find(p => p.id === selectedProject)?.name}
          </div>
          <div className="text-xs text-emerald-400 mt-2">
            FDV: ${parseFloat(fdv).toLocaleString('en-US', { maximumFractionDigits: 1 })}B • Airdrop: {airdropPercentage}% of FDV
          </div>
          
          {/* Breakdown */}
          <div className="mt-4 pt-4 border-t border-emerald-700/50">
            <h4 className="text-xs font-medium text-emerald-200 mb-2">Breakdown:</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-gray-800/30 rounded px-2 py-1">
                <div className="text-emerald-400">Airdrop Pool</div>
                <div className="text-emerald-100">${totalAirdropValue.toLocaleString('en-US', { maximumFractionDigits: 2 })}</div>
              </div>
              <div className="bg-gray-800/30 rounded px-2 py-1">
                <div className="text-emerald-400">Your Share</div>
                <div className="text-emerald-100">{yourSharePercentage.toFixed(4)}%</div>
              </div>
              <div className="bg-gray-800/30 rounded px-2 py-1">
                <div className="text-emerald-400">Your Points</div>
                <div className="text-emerald-100">{parseFloat(points).toLocaleString()}</div>
              </div>
              <div className="bg-gray-800/30 rounded px-2 py-1">
                <div className="text-emerald-400">Total Pool</div>
                <div className="text-emerald-100">{parseFloat(totalPointsPool).toLocaleString()}</div>
              </div>
            </div>
          </div>
          
          <div className="text-xs text-emerald-400 mt-3">
            Formula: (FDV × Airdrop%) × (Your Points / Total Points Pool)
          </div>
        </div>

        {/* Extended Referral */}
        {(selectedProject === 'extended' || true) && (
          <div className="bg-emerald-900/30 border border-emerald-700/50 rounded-2xl p-5 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Link className="w-5 h-5 text-emerald-400" />
              <h3 className="font-semibold text-emerald-100 text-sm">Extended Referral Link</h3>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-gray-800/50 rounded-lg px-3 py-2 text-sm text-emerald-200 truncate">
                https://app.extended.exchange/join/YAPS
              </div>
              <button
                onClick={handleOpenReferral}
                className="flex items-center justify-center w-10 h-10 bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors"
              >
                <Link className="w-4 h-4 text-emerald-100" />
              </button>
            </div>
            <p className="text-xs text-emerald-300 mt-2">
              Use this link to get bonus points when joining Extended Exchange
            </p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl p-4 mb-6">
          <div className="flex items-start">
            <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 mr-2 flex-shrink-0" />
            <p className="text-xs text-amber-200">
              <strong>⚠️ Important Disclaimer:</strong> This calculator provides estimates only and should not be considered financial advice. Actual airdrop amounts, token valuations, and distribution methods may vary significantly from the simulated results. The points shown are hypothetical and based on assumed platform activity levels. Always do your own research (DYOR) and never invest more than you can afford to lose.
            </p>
          </div>
        </div>

        {/* Pro Tips */}
        <div className="space-y-4 mb-8">
          <h3 className="font-semibold text-emerald-100 text-sm">💡 Pro Tips to Maximize Your DEX Points</h3>
          
          <div className="bg-gray-800/30 rounded-lg p-3 border border-emerald-700/20">
            <h4 className="font-medium text-emerald-200 text-sm mb-1">📋 Use Limit Orders</h4>
            <p className="text-xs text-emerald-300">
              Place limit orders instead of market orders to earn maker rewards and benefit from higher point multipliers. Most DEX platforms reward users who add liquidity and depth to the order book.
            </p>
          </div>

          <div className="bg-gray-800/30 rounded-lg p-3 border border-emerald-700/20">
            <h4 className="font-medium text-emerald-200 text-sm mb-1">💹 Boost Your Trading Volume</h4>
            <p className="text-xs text-emerald-300">
              Use leverage strategically to increase your notional trading volume without deploying additional capital. Remember — points are typically awarded based on notional volume, not just the actual funds at risk.
            </p>
          </div>

          <div className="bg-gray-800/30 rounded-lg p-3 border border-emerald-700/20">
            <h4 className="font-medium text-emerald-200 text-sm mb-1">🎯 Trade Niche Assets</h4>
            <p className="text-xs text-emerald-300">
              Focus on low-volume or less popular assets with lower funding or interest rates. These pairs often provide higher point multipliers, as platforms aim to bootstrap liquidity for new or undertraded markets.
            </p>
          </div>

          <div className="bg-gray-800/30 rounded-lg p-3 border border-emerald-700/20">
            <h4 className="font-medium text-emerald-200 text-sm mb-1">⚡ Controlled Liquidation Strategy</h4>
            <p className="text-xs text-emerald-300">
              For advanced traders only: consider intentional liquidations while maintaining a hedged position on another DEX. Liquidations can sometimes yield significant point rewards, while your hedge offsets the potential loss.⚠️ This strategy carries high risk and should only be attempted if you fully understand liquidation and hedging mechanics.
            </p>
          </div>

          <div className="bg-gray-800/30 rounded-lg p-3 border border-emerald-700/20">
            <h4 className="font-medium text-emerald-200 text-sm mb-1">📅 Stay Consistent</h4>
            <p className="text-xs text-emerald-300">
              Trade regularly and steadily instead of in short bursts. Many DEXes offer daily activity multipliers that reward consistent engagement over one-time, high-volume sessions.
            </p>
          </div>

          <div className="bg-gray-800/30 rounded-lg p-3 border border-emerald-700/20">
            <h4 className="font-medium text-emerald-200 text-sm mb-1">🔗 Diversify Across Platforms</h4>
            <p className="text-xs text-emerald-300">
              Don't rely on a single DEX. Spread your activity across multiple airdrop programs to maximize your overall reward potential. Each platform has its own point system, multiplier logic, and reward structure — diversification increases your exposure to potential high-value drops.
            </p>
          </div>
        </div>

        <div className="text-center text-xs text-amber-400/80 mb-8">
          <p><strong>⚠️ Risk Warning:</strong> These strategies involve significant financial risk. Leveraged trading, deliberate liquidations, and high-frequency trading can result in substantial losses. Only trade with capital you can afford to lose and ensure you fully understand the mechanics before applying any strategy.</p>
        </div>
      </div>
    </div>
  );
};

// Delete Confirmation Modal
const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, airdropName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl border border-emerald-700/30 p-6 max-w-md w-full">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-emerald-100">Confirm Deletion</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <p className="text-emerald-300 mb-6">
          Are you sure you want to delete <span className="font-semibold">{airdropName}</span>? This action cannot be undone.
        </p>
        
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-xl font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-red-600 hover:bg-red-500 text-white py-2 rounded-xl font-medium transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

// Success Message Component
const SuccessMessage = ({ message, isVisible, onClose }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-emerald-700 text-white px-4 py-2 rounded-lg shadow-lg z-50 flex items-center gap-2">
      <CheckCircle className="w-5 h-5" />
      <span className="text-sm">{message}</span>
      <button onClick={onClose} className="ml-2">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

// Admin Component
const Admin = ({ onNavigateHome, airdrops, setAirdrops }) => {
  const [newAirdrop, setNewAirdrop] = useState({
    name: '',
    logo: '',
    status: 'Active',
    description: '',
    category: 'dex',
    externalLink: ''
  });
  
  const [editingAirdrop, setEditingAirdrop] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleteTargetName, setDeleteTargetName] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleAddAirdrop = (e) => {
    e.preventDefault();
    if (newAirdrop.name && newAirdrop.logo) {
      const airdropWithId = { ...newAirdrop, id: Date.now() };
      setAirdrops([...airdrops, airdropWithId]);
      setNewAirdrop({
        name: '',
        logo: '',
        status: 'Active',
        description: '',
        category: 'dex',
        externalLink: ''
      });
      showSuccessMessage('Airdrop added successfully!');
    }
  };

  const handleEditAirdrop = (airdrop) => {
    setEditingAirdrop({
      name: airdrop.name,
      logo: airdrop.logo,
      status: airdrop.status,
      description: airdrop.description,
      category: airdrop.category,
      externalLink: airdrop.externalLink
    });
    setEditingId(airdrop.id);
  };

  const handleUpdateAirdrop = (e) => {
    e.preventDefault();
    if (editingAirdrop.name && editingAirdrop.logo) {
      setAirdrops(airdrops.map(airdrop => 
        airdrop.id === editingId ? { ...editingAirdrop, id: editingId } : airdrop
      ));
      setEditingAirdrop(null);
      setEditingId(null);
      showSuccessMessage('Airdrop updated successfully!');
    }
  };

  const openDeleteModal = (id, name) => {
    setDeleteTargetId(id);
    setDeleteTargetName(name);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setAirdrops(airdrops.filter(airdrop => airdrop.id !== deleteTargetId));
    setShowDeleteModal(false);
    setDeleteTargetId(null);
    setDeleteTargetName('');
    showSuccessMessage('Airdrop deleted successfully!');
  };

  const handleCancelEdit = () => {
    setEditingAirdrop(null);
    setEditingId(null);
  };

  const showSuccessMessage = (message) => {
    setSuccessMessage(message);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setSuccessMessage('');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-emerald-950 text-white p-4">
      <div className="max-w-md mx-auto pt-16">
        <div className="text-center mb-8">
          <button
            onClick={onNavigateHome}
            className="text-emerald-400 hover:text-emerald-300 text-sm mb-4 block w-full text-left"
          >
            ← Back to Tools
          </button>
          <h1 className="text-2xl font-bold text-emerald-100 mb-2">Admin Panel</h1>
          <p className="text-emerald-300 text-sm">Manage airdrops and content</p>
        </div>

        {/* Add New Airdrop Form */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-emerald-800/30 p-6 mb-6">
          <h2 className="text-lg font-semibold text-emerald-100 mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Add New Airdrop
          </h2>
          <form onSubmit={handleAddAirdrop} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">Name</label>
              <input
                type="text"
                value={newAirdrop.name}
                onChange={(e) => setNewAirdrop({...newAirdrop, name: e.target.value})}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                placeholder="Airdrop name"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">Logo URL</label>
              <input
                type="text"
                value={newAirdrop.logo}
                onChange={(e) => setNewAirdrop({...newAirdrop, logo: e.target.value})}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                placeholder="https://example.com/logo.png"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">External Link</label>
              <input
                type="text"
                value={newAirdrop.externalLink}
                onChange={(e) => setNewAirdrop({...newAirdrop, externalLink: e.target.value})}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                placeholder="https://example.com"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">Category</label>
              <select
                value={newAirdrop.category}
                onChange={(e) => setNewAirdrop({...newAirdrop, category: e.target.value})}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
              >
                <option value="dex">DEX</option>
                <option value="points">Points</option>
                <option value="testnet">Testnet</option>
                <option value="retro">Retro</option>
                <option value="chain">Chain</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">Status</label>
              <select
                value={newAirdrop.status}
                onChange={(e) => setNewAirdrop({...newAirdrop, status: e.target.value})}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
              >
                <option value="Active">Active</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Ended">Ended</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">Description</label>
              <input
                type="text"
                value={newAirdrop.description}
                onChange={(e) => setNewAirdrop({...newAirdrop, description: e.target.value})}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                placeholder="Short description"
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-medium transition-colors"
            >
              Add Airdrop
            </button>
          </form>
        </div>

        {/* Edit Airdrop Form */}
        {editingAirdrop && (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-emerald-800/30 p-6 mb-6">
            <h2 className="text-lg font-semibold text-emerald-100 mb-4 flex items-center justify-between">
              <span>Edit Airdrop</span>
              <button onClick={handleCancelEdit} className="text-amber-400 hover:text-amber-300">
                <X className="w-5 h-5" />
              </button>
            </h2>
            <form onSubmit={handleUpdateAirdrop} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-emerald-200 mb-2">Name</label>
                <input
                  type="text"
                  value={editingAirdrop.name}
                  onChange={(e) => setEditingAirdrop({...editingAirdrop, name: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-emerald-200 mb-2">Logo URL</label>
                <input
                  type="text"
                  value={editingAirdrop.logo}
                  onChange={(e) => setEditingAirdrop({...editingAirdrop, logo: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-emerald-200 mb-2">External Link</label>
                <input
                  type="text"
                  value={editingAirdrop.externalLink}
                  onChange={(e) => setEditingAirdrop({...editingAirdrop, externalLink: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-emerald-200 mb-2">Category</label>
                <select
                  value={editingAirdrop.category}
                  onChange={(e) => setEditingAirdrop({...editingAirdrop, category: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                >
                  <option value="dex">DEX</option>
                  <option value="points">Points</option>
                  <option value="testnet">Testnet</option>
                  <option value="retro">Retro</option>
                  <option value="chain">Chain</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-emerald-200 mb-2">Status</label>
                <select
                  value={editingAirdrop.status}
                  onChange={(e) => setEditingAirdrop({...editingAirdrop, status: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                >
                  <option value="Active">Active</option>
                  <option value="Upcoming">Upcoming</option>
                  <option value="Ended">Ended</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-emerald-200 mb-2">Description</label>
                <input
                  type="text"
                  value={editingAirdrop.description}
                  onChange={(e) => setEditingAirdrop({...editingAirdrop, description: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-medium transition-colors"
                >
                  Update Airdrop
                </button>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex-1 bg-gray-600 hover:bg-gray-500 text-white py-3 rounded-xl font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Airdrops List */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-emerald-800/30 p-6">
          <h2 className="text-lg font-semibold text-emerald-100 mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Current Airdrops
          </h2>
          <div className="space-y-3">
            {airdrops.map((airdrop, index) => (
              <div key={airdrop.id || index} className="bg-gray-700/50 rounded-xl p-4 border border-emerald-700/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden">
                      <img 
                        src={airdrop.logo} 
                        alt={airdrop.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-emerald-100 text-sm">{airdrop.name}</h3>
                      <span className="text-xs text-emerald-300">{airdrop.category}</span>
                      <p className="text-xs text-emerald-400 mt-1">{airdrop.externalLink}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEditAirdrop(airdrop)}
                      className="p-2 bg-amber-700 hover:bg-amber-600 rounded-lg transition-colors"
                    >
                      <Edit3 className="w-4 h-4 text-amber-100" />
                    </button>
                    <button
                      onClick={() => openDeleteModal(airdrop.id, airdrop.name)}
                      className="p-2 bg-red-700 hover:bg-red-600 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-100" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-xs text-emerald-400">{airdrop.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        airdropName={deleteTargetName}
      />

      {/* Success Message */}
      <SuccessMessage
        message={successMessage}
        isVisible={showSuccess}
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
};

// Login Component
const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple authentication - in a real app, this would be handled securely
    if (username === 'admin' && password === 'amalia123') {
      onLogin();
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-emerald-950 text-white p-4 flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-800 rounded-full mb-4">
            <Lock className="w-8 h-8 text-emerald-100" />
          </div>
          <h1 className="text-2xl font-bold text-emerald-100 mb-2">Admin Login</h1>
          <p className="text-emerald-300">Enter your credentials to access admin panel</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-emerald-800/30 p-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                placeholder="Enter username"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-emerald-200 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700/50 border border-emerald-700/30 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-emerald-100"
                placeholder="Enter password"
                required
              />
            </div>
            
            {error && (
              <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl p-3">
                <p className="text-amber-200 text-sm">{error}</p>
              </div>
            )}
            
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'calculator', 'nansen', 'admin', or 'login'
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [airdrops, setAirdrops] = useState([
    {
      id: 1,
      name: 'Meteora',
      logo: 'https://placehold.co/64x64/000000/FFFFFF?text=M',
      status: 'Active',
      description: 'DeFi protocol airdrop',
      category: 'dex',
      externalLink: 'https://meteora.dex'
    },
    {
      id: 2,
      name: 'Jupiter',
      logo: 'https://placehold.co/64x64/000000/FFFFFF?text=J',
      status: 'Upcoming',
      description: 'DEX aggregator airdrop',
      category: 'dex',
      externalLink: 'https://jupiter.dex'
    },
    {
      id: 3,
      name: 'Reya',
      logo: 'https://cdn.prod.website-files.com/66b5e4e47712e879f0c5ef1b/686bcf104a9c1d2d2c69c5da_r.svg',
      status: 'Active',
      description: 'Perpetual DEX airdrop',
      category: 'dex',
      externalLink: 'https://reya.dex'
    },
    {
      id: 4,
      name: 'Extended',
      logo: 'https://i.ibb.co.com/3ydQbRX3/Icon-with-background-400x400.png',
      status: 'Active',
      description: 'Perpetual DEX airdrop',
      category: 'dex',
      externalLink: 'https://extended.dex'
    },
    {
      id: 5,
      name: 'Pacifica',
      logo: 'https://i.ibb.co.com/MyYts5Ft/Cyan-Logo-Dark-Background.png',
      status: 'Active',
      description: 'Perpetual DEX airdrop',
      category: 'dex',
      externalLink: 'https://pacifica.dex'
    },
    {
      id: 6,
      name: 'Paradex',
      logo: 'https://placehold.co/64x64/000000/FFFFFF?text=P',
      status: 'Active',
      description: 'Perpetual DEX airdrop',
      category: 'dex',
      externalLink: 'https://paradex.dex'
    }
  ]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('admin');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('home');
  };

  const handleNavigateToCalculator = () => {
    setCurrentPage('calculator');
  };

  const handleNavigateToNansenChecker = () => {
    setCurrentPage('nansen');
  };

  const handleNavigateHome = () => {
    setCurrentPage('home');
  };

  const handleNavigateToAdmin = () => {
    if (isLoggedIn) {
      setCurrentPage('admin');
    } else {
      setCurrentPage('login');
    }
  };

  return (
    <div className="App">
      {currentPage === 'login' ? (
        <Login onLogin={handleLogin} />
      ) : currentPage === 'home' ? (
        <Home 
          onNavigateToCalculator={handleNavigateToCalculator} 
          onNavigateToNansenChecker={handleNavigateToNansenChecker}
          airdrops={airdrops} 
        />
      ) : currentPage === 'calculator' ? (
        <CalculatorPage onNavigateHome={handleNavigateHome} />
      ) : currentPage === 'nansen' ? (
        <NansenChecker onNavigateHome={handleNavigateHome} />
      ) : (
        <Admin 
          onNavigateHome={handleNavigateHome} 
          airdrops={airdrops} 
          setAirdrops={setAirdrops}
        />
      )}
      
      {/* Admin Link */}
      <div className="fixed bottom-4 right-4">
        <button
          onClick={handleNavigateToAdmin}
          className="bg-emerald-700 hover:bg-emerald-600 text-white p-3 rounded-full shadow-lg transition-colors"
        >
          {isLoggedIn ? (
            <Upload className="w-5 h-5" />
          ) : (
            <Lock className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
}
