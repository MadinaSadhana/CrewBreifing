import { MapPin, Plane, Coffee, ShoppingBag, Wifi, Car, Accessibility, ShieldCheck, Clock, Star, Navigation, Search } from "lucide-react";
import { useState } from "react";

interface RoutePoint {
  id: string;
  name: string;
  type: 'gate' | 'dining' | 'shopping' | 'restroom' | 'service' | 'current';
  x: number;
  y: number;
  icon: any;
  details: string;
  walkTime: string;
  status?: string;
  hours?: string;
  rating?: number;
}

interface RoutePath {
  from: string;
  to: string;
  distance: string;
}

export default function AirportMap() {
  const [selectedPoint, setSelectedPoint] = useState<RoutePoint | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const routePoints: RoutePoint[] = [
    // Current location
    { id: 'current', name: 'You Are Here', type: 'current', x: 50, y: 50, icon: MapPin, details: 'Terminal 2 Main Concourse', walkTime: '0 min', status: 'Current Location' },
    
    // Gates
    { id: 'gate-b8', name: 'Gate B8', type: 'gate', x: 120, y: 30, icon: Plane, details: 'Your Departure Gate - AA 1847', walkTime: '5 min', status: 'Boarding 2:45 PM', hours: 'Active' },
    { id: 'gate-b10', name: 'Gate B10', type: 'gate', x: 130, y: 35, icon: Plane, details: 'United 542 to Chicago', walkTime: '6 min', status: 'Delayed', hours: 'Active' },
    { id: 'gate-b6', name: 'Gate B6', type: 'gate', x: 110, y: 25, icon: Plane, details: 'Southwest 1205 to Phoenix', walkTime: '4 min', status: 'On Time', hours: 'Active' },
    { id: 'gate-a12', name: 'Gate A12', type: 'gate', x: 140, y: 45, icon: Plane, details: 'Delta 892 to Atlanta', walkTime: '8 min', status: 'Boarding', hours: 'Active' },
    
    // Dining
    { id: 'starbucks', name: 'Starbucks', type: 'dining', x: 80, y: 35, icon: Coffee, details: 'Coffee & Pastries', walkTime: '3 min', status: 'Open', hours: '5:00 AM - 11:00 PM', rating: 4.2 },
    { id: 'food-court', name: 'Food Court', type: 'dining', x: 90, y: 65, icon: Coffee, details: 'Multiple Restaurant Options', walkTime: '4 min', status: 'Open', hours: '6:00 AM - 10:00 PM', rating: 4.0 },
    { id: 'wolfgang-puck', name: 'Wolfgang Puck', type: 'dining', x: 70, y: 70, icon: Coffee, details: 'Fine Dining Restaurant', walkTime: '5 min', status: 'Open', hours: '11:00 AM - 9:00 PM', rating: 4.6 },
    { id: 'panda-express', name: 'Panda Express', type: 'dining', x: 95, y: 45, icon: Coffee, details: 'Asian Fast Food', walkTime: '4 min', status: 'Open', hours: '7:00 AM - 9:00 PM', rating: 3.8 },
    { id: 'shake-shack', name: 'Shake Shack', type: 'dining', x: 75, y: 55, icon: Coffee, details: 'Burgers & Shakes', walkTime: '3 min', status: 'Open', hours: '8:00 AM - 10:00 PM', rating: 4.3 },
    
    // Shopping
    { id: 'duty-free', name: 'Duty Free', type: 'shopping', x: 60, y: 40, icon: ShoppingBag, details: 'Tax-free Shopping', walkTime: '2 min', status: 'Open', hours: '24 Hours', rating: 4.1 },
    { id: 'gift-shop', name: 'LAX Gift Shop', type: 'shopping', x: 100, y: 80, icon: ShoppingBag, details: 'Souvenirs & Travel Essentials', walkTime: '6 min', status: 'Open', hours: '6:00 AM - 11:00 PM', rating: 3.9 },
    { id: 'newsstand', name: 'Hudson News', type: 'shopping', x: 65, y: 55, icon: ShoppingBag, details: 'Books, Magazines & Snacks', walkTime: '2 min', status: 'Open', hours: '5:30 AM - 11:30 PM', rating: 3.7 },
    { id: 'electronics', name: 'Best Buy Express', type: 'shopping', x: 105, y: 40, icon: ShoppingBag, details: 'Electronics & Accessories', walkTime: '5 min', status: 'Open', hours: '7:00 AM - 10:00 PM', rating: 4.0 },
    
    // Restrooms & Services
    { id: 'restroom-1', name: 'Restrooms', type: 'restroom', x: 40, y: 45, icon: Accessibility, details: 'Near Security Checkpoint', walkTime: '1 min', status: 'Available', hours: '24 Hours' },
    { id: 'restroom-2', name: 'Restrooms', type: 'restroom', x: 110, y: 55, icon: Accessibility, details: 'Near Gate Area', walkTime: '4 min', status: 'Available', hours: '24 Hours' },
    { id: 'restroom-3', name: 'Family Restroom', type: 'restroom', x: 85, y: 75, icon: Accessibility, details: 'Family & Accessible Facilities', walkTime: '5 min', status: 'Available', hours: '24 Hours' },
    { id: 'wifi-lounge', name: 'WiFi Lounge', type: 'service', x: 85, y: 50, icon: Wifi, details: 'Free WiFi & Device Charging', walkTime: '3 min', status: 'Open', hours: '24 Hours' },
    { id: 'security', name: 'Security Exit', type: 'service', x: 30, y: 50, icon: ShieldCheck, details: 'TSA Security Checkpoint Exit', walkTime: '2 min', status: 'Open', hours: '24 Hours' },
    { id: 'ground-transport', name: 'Ground Transport', type: 'service', x: 20, y: 70, icon: Car, details: 'Taxis, Rideshare & Shuttles', walkTime: '8 min', status: 'Available', hours: '24 Hours' },
    { id: 'baggage-claim', name: 'Baggage Claim', type: 'service', x: 25, y: 35, icon: ShieldCheck, details: 'Terminal 2 Baggage Claim', walkTime: '7 min', status: 'Available', hours: '24 Hours' },
    { id: 'information', name: 'Information Desk', type: 'service', x: 55, y: 60, icon: MapPin, details: 'Airport Information & Assistance', walkTime: '2 min', status: 'Open', hours: '6:00 AM - 12:00 AM' },
  ];

  const filteredPoints = routePoints.filter(point => {
    const matchesSearch = point.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         point.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || point.type === filterType;
    return matchesSearch && matchesFilter && point.type !== 'current';
  });

  const routePaths: RoutePath[] = [
    { from: 'current', to: 'gate-b8', distance: '5 min' },
    { from: 'current', to: 'starbucks', distance: '3 min' },
    { from: 'current', to: 'duty-free', distance: '2 min' },
    { from: 'current', to: 'restroom-1', distance: '1 min' },
    { from: 'current', to: 'wifi-lounge', distance: '3 min' },
    ...(selectedPoint ? [{ from: 'current', to: selectedPoint.id, distance: selectedPoint.walkTime }] : []),
  ];

  const getPointColor = (type: string) => {
    switch (type) {
      case 'current': return 'fill-red-500';
      case 'gate': return 'fill-blue-500';
      case 'dining': return 'fill-green-500';
      case 'shopping': return 'fill-purple-500';
      case 'restroom': return 'fill-orange-500';
      case 'service': return 'fill-gray-500';
      default: return 'fill-gray-400';
    }
  };

  const getPointBorderColor = (type: string) => {
    switch (type) {
      case 'current': return 'stroke-red-600';
      case 'gate': return 'stroke-blue-600';
      case 'dining': return 'stroke-green-600';
      case 'shopping': return 'stroke-purple-600';
      case 'restroom': return 'stroke-orange-600';
      case 'service': return 'stroke-gray-600';
      default: return 'stroke-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100">
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-gray-900 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-blue-600" />
            Terminal 2 Interactive Map
          </h4>
          <div className="text-sm text-gray-500 flex items-center">
            <Navigation className="w-4 h-4 mr-1" />
            Live Navigation
          </div>
        </div>
        
        {/* Search and Filter */}
        <div className="flex gap-2 mb-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search locations..."
              className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              data-testid="map-search-input"
            />
          </div>
          <select
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            data-testid="map-filter-select"
          >
            <option value="all">All</option>
            <option value="gate">Gates</option>
            <option value="dining">Dining</option>
            <option value="shopping">Shopping</option>
            <option value="restroom">Restrooms</option>
            <option value="service">Services</option>
          </select>
        </div>
      </div>
      
      <div className="flex">
        {/* Map Container */}
        <div className="flex-1 p-4">
          <div className="relative bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 rounded-xl border-2 border-slate-200 overflow-hidden shadow-inner" style={{ height: '400px' }}>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 160 110">
              {/* Background patterns */}
              <defs>
                <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
                  <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#CBD5E1" strokeWidth="0.3" opacity="0.4"/>
                </pattern>
                <linearGradient id="terminalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor:"#F1F5F9", stopOpacity:0.8}} />
                  <stop offset="50%" style={{stopColor:"#E2E8F0", stopOpacity:0.6}} />
                  <stop offset="100%" style={{stopColor:"#CBD5E1", stopOpacity:0.4}} />
                </linearGradient>
                <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="1" dy="1" stdDeviation="1" floodColor="#64748B" floodOpacity="0.2"/>
                </filter>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              
              {/* Terminal building structure */}
              <rect x="20" y="25" width="120" height="60" fill="url(#terminalGradient)" stroke="#475569" strokeWidth="1.5" rx="8" filter="url(#shadow)" />
              
              {/* Terminal sections */}
              <rect x="25" y="30" width="35" height="50" fill="#F8FAFC" stroke="#64748B" strokeWidth="0.8" rx="4" opacity="0.7" />
              <rect x="65" y="30" width="35" height="50" fill="#F8FAFC" stroke="#64748B" strokeWidth="0.8" rx="4" opacity="0.7" />
              <rect x="105" y="30" width="30" height="50" fill="#F8FAFC" stroke="#64748B" strokeWidth="0.8" rx="4" opacity="0.7" />
              
              {/* Concourse walkways */}
              <rect x="22" y="50" width="116" height="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.5" rx="2" opacity="0.8" />
              <rect x="22" y="62" width="116" height="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.5" rx="2" opacity="0.8" />
              
              {/* Directional arrows on walkways */}
              <polygon points="30,54 35,54 32.5,57" fill="#6366F1" opacity="0.6" />
              <polygon points="50,54 55,54 52.5,57" fill="#6366F1" opacity="0.6" />
              <polygon points="70,54 75,54 72.5,57" fill="#6366F1" opacity="0.6" />
              <polygon points="90,54 95,54 92.5,57" fill="#6366F1" opacity="0.6" />
              <polygon points="110,54 115,54 112.5,57" fill="#6366F1" opacity="0.6" />
              
              {/* Route paths with enhanced styling */}
              {routePaths.map((path, index) => {
                const fromPoint = routePoints.find(p => p.id === path.from);
                const toPoint = routePoints.find(p => p.id === path.to);
                if (!fromPoint || !toPoint) return null;
                
                const isSelected = selectedPoint?.id === toPoint.id;
                
                return (
                  <g key={index}>
                    {/* Shadow line for depth */}
                    <line
                      x1={fromPoint.x + 0.5}
                      y1={fromPoint.y + 0.5}
                      x2={toPoint.x + 0.5}
                      y2={toPoint.y + 0.5}
                      stroke="#000000"
                      strokeWidth={isSelected ? "2.5" : "1.5"}
                      strokeDasharray="4,4"
                      opacity="0.1"
                    />
                    {/* Main route line */}
                    <line
                      x1={fromPoint.x}
                      y1={fromPoint.y}
                      x2={toPoint.x}
                      y2={toPoint.y}
                      stroke={isSelected ? "#2563EB" : "#64748B"}
                      strokeWidth={isSelected ? "2" : "1.2"}
                      strokeDasharray="4,4"
                      opacity={isSelected ? "0.9" : "0.5"}
                      strokeLinecap="round"
                    />
                    {/* Animated flow dots for selected route */}
                    {isSelected && (
                      <circle r="1.5" fill="#2563EB" opacity="0.8">
                        <animateMotion dur="3s" repeatCount="indefinite">
                          <path d={`M ${fromPoint.x} ${fromPoint.y} L ${toPoint.x} ${toPoint.y}`} />
                        </animateMotion>
                      </circle>
                    )}
                  </g>
                );
              })}
              
              {/* Enhanced route points with 3D effect */}
              {routePoints.map((point) => {
                const isVisible = point.type === 'current' || filteredPoints.some(p => p.id === point.id) || selectedPoint?.id === point.id;
                if (!isVisible) return null;
                
                const isSelected = selectedPoint?.id === point.id;
                const pointSize = point.type === 'current' ? 6 : isSelected ? 5 : 4;
                
                return (
                  <g 
                    key={point.id} 
                    className="cursor-pointer transform transition-all duration-200 hover:scale-110" 
                    onClick={() => setSelectedPoint(point.type === 'current' ? null : point)}
                    data-testid={`map-point-${point.id}`}
                  >
                    {/* Drop shadow */}
                    <circle
                      cx={point.x + 1}
                      cy={point.y + 1}
                      r={pointSize}
                      fill="#000000"
                      opacity="0.2"
                    />
                    
                    {/* Outer ring for depth */}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={pointSize + 1}
                      className={getPointBorderColor(point.type)}
                      strokeWidth="2"
                      fill="none"
                      opacity="0.6"
                    />
                    
                    {/* Main point */}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={pointSize}
                      className={`${getPointColor(point.type)} stroke-white`}
                      strokeWidth="1.5"
                      style={{ 
                        filter: isSelected ? 'drop-shadow(0 3px 6px rgba(0,0,0,0.3)) brightness(1.1)' : 'drop-shadow(0 1px 3px rgba(0,0,0,0.2))',
                        transition: 'all 0.2s ease'
                      }}
                    />
                    
                    {/* Inner highlight for glossy effect */}
                    <circle
                      cx={point.x - 1}
                      cy={point.y - 1}
                      r={pointSize * 0.4}
                      fill="#FFFFFF"
                      opacity="0.4"
                    />
                    
                    {/* Icon overlay for non-current points */}
                    {point.type !== 'current' && (
                      <foreignObject
                        x={point.x - 3}
                        y={point.y - 3}
                        width="6"
                        height="6"
                        className="pointer-events-none"
                      >
                        <point.icon 
                          className="w-1.5 h-1.5 text-white" 
                          style={{ fontSize: '2px' }}
                        />
                      </foreignObject>
                    )}
                    
                    {/* Enhanced label with background */}
                    <rect
                      x={point.x - 15}
                      y={point.y - (point.type === 'current' ? 18 : 16)}
                      width="30"
                      height="8"
                      fill={isSelected ? "#1E40AF" : "#475569"}
                      rx="4"
                      opacity="0.9"
                    />
                    <text
                      x={point.x}
                      y={point.y - (point.type === 'current' ? 12 : 10)}
                      textAnchor="middle"
                      className="font-semibold fill-white"
                      style={{ fontSize: '3.5px' }}
                    >
                      {point.name}
                    </text>
                    
                    {/* Current location radar effect */}
                    {point.type === 'current' && (
                      <>
                        <circle
                          cx={point.x}
                          cy={point.y}
                          r="10"
                          fill="none"
                          stroke="#EF4444"
                          strokeWidth="1.5"
                          opacity="0.4"
                        >
                          <animate
                            attributeName="r"
                            values="10;15;10"
                            dur="2s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.4;0.1;0.4"
                            dur="2s"
                            repeatCount="indefinite"
                          />
                        </circle>
                        <circle
                          cx={point.x}
                          cy={point.y}
                          r="8"
                          fill="none"
                          stroke="#EF4444"
                          strokeWidth="1"
                          opacity="0.6"
                        >
                          <animate
                            attributeName="r"
                            values="8;12;8"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      </>
                    )}
                    
                    {/* Enhanced selection highlight with pulse */}
                    {isSelected && point.type !== 'current' && (
                      <>
                        <circle
                          cx={point.x}
                          cy={point.y}
                          r="8"
                          fill="none"
                          stroke="#2563EB"
                          strokeWidth="2"
                          opacity="0.7"
                        >
                          <animate
                            attributeName="r"
                            values="8;12;8"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.7;0.3;0.7"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                        </circle>
                        <circle
                          cx={point.x}
                          cy={point.y}
                          r="6"
                          fill="none"
                          stroke="#3B82F6"
                          strokeWidth="1"
                          opacity="0.8"
                        >
                          <animate
                            attributeName="r"
                            values="6;9;6"
                            dur="1s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
        
        {/* Detail Panel */}
        {selectedPoint && (
          <div className="w-80 bg-gray-50 border-l border-gray-200">
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getPointColor(selectedPoint.type).replace('fill', 'bg')}`}>
                    <selectedPoint.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="ml-3">
                    <h5 className="font-semibold text-gray-900">{selectedPoint.name}</h5>
                    <p className="text-sm text-gray-600">{selectedPoint.details}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedPoint(null)}
                  className="text-gray-400 hover:text-gray-600"
                  data-testid="close-detail-panel"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Walking Time
                  </span>
                  <span className="font-medium text-blue-600">{selectedPoint.walkTime}</span>
                </div>
                
                {selectedPoint.status && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Status</span>
                    <span className={`font-medium ${
                      selectedPoint.status === 'Open' || selectedPoint.status === 'Available' || selectedPoint.status === 'On Time' 
                        ? 'text-green-600' 
                        : selectedPoint.status === 'Delayed' 
                        ? 'text-red-600' 
                        : 'text-blue-600'
                    }`}>
                      {selectedPoint.status}
                    </span>
                  </div>
                )}
                
                {selectedPoint.hours && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Hours</span>
                    <span className="font-medium">{selectedPoint.hours}</span>
                  </div>
                )}
                
                {selectedPoint.rating && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Rating
                    </span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="ml-1 font-medium">{selectedPoint.rating}</span>
                    </div>
                  </div>
                )}
                
                <button 
                  className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                  data-testid="navigate-button"
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Bottom Section */}
      <div className="p-4 border-t border-gray-100">
        {/* Legend */}
        <div className="grid grid-cols-3 gap-2 text-xs mb-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span>Gates</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span>Dining</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
            <span>Shopping</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
            <span>Restrooms</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gray-500 rounded-full mr-2"></div>
            <span>Services</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <span>You Are Here</span>
          </div>
        </div>
        
        {/* Quick Access */}
        <div className="bg-blue-50 p-3 rounded-lg">
          <h5 className="font-medium text-blue-900 mb-2">Priority Destinations</h5>
          <div className="space-y-2 text-sm">
            <button 
              className="w-full flex justify-between items-center text-left hover:bg-blue-100 p-2 rounded transition-colors"
              onClick={() => setSelectedPoint(routePoints.find(p => p.id === 'gate-b8') || null)}
              data-testid="quick-gate-button"
            >
              <div className="flex items-center text-blue-800">
                <Plane className="w-4 h-4 mr-2" />
                <span>Your Gate (B8)</span>
              </div>
              <span className="text-blue-600 font-medium">5 min walk</span>
            </button>
            <button 
              className="w-full flex justify-between items-center text-left hover:bg-green-100 p-2 rounded transition-colors"
              onClick={() => setSelectedPoint(routePoints.find(p => p.id === 'starbucks') || null)}
              data-testid="quick-dining-button"
            >
              <div className="flex items-center text-green-800">
                <Coffee className="w-4 h-4 mr-2" />
                <span>Nearest Coffee (Starbucks)</span>
              </div>
              <span className="text-green-600 font-medium">3 min walk</span>
            </button>
            <button 
              className="w-full flex justify-between items-center text-left hover:bg-orange-100 p-2 rounded transition-colors"
              onClick={() => setSelectedPoint(routePoints.find(p => p.id === 'restroom-1') || null)}
              data-testid="quick-restroom-button"
            >
              <div className="flex items-center text-orange-800">
                <Accessibility className="w-4 h-4 mr-2" />
                <span>Nearest Restroom</span>
              </div>
              <span className="text-orange-600 font-medium">1 min walk</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}