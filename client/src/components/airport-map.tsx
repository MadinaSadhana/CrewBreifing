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
    { id: 'current', name: 'You Are Here', type: 'current', x: 100, y: 95, icon: MapPin, details: 'Terminal 2 Main Concourse', walkTime: '0 min', status: 'Current Location' },
    
    // Gates - Concourse A
    { id: 'gate-a1', name: 'Gate A1', type: 'gate', x: 35, y: 45, icon: Plane, details: 'Southwest 1205 to Phoenix', walkTime: '6 min', status: 'On Time', hours: 'Active' },
    { id: 'gate-a5', name: 'Gate A5', type: 'gate', x: 50, y: 45, icon: Plane, details: 'JetBlue 891 to Boston', walkTime: '7 min', status: 'Boarding', hours: 'Active' },
    { id: 'gate-a8', name: 'Gate A8', type: 'gate', x: 65, y: 45, icon: Plane, details: 'Alaska 423 to Seattle', walkTime: '8 min', status: 'Delayed', hours: 'Active' },
    { id: 'gate-a12', name: 'Gate A12', type: 'gate', x: 85, y: 45, icon: Plane, details: 'Delta 892 to Atlanta', walkTime: '9 min', status: 'On Time', hours: 'Active' },
    
    // Gates - Concourse B (Your Gate)
    { id: 'gate-b2', name: 'Gate B2', type: 'gate', x: 115, y: 45, icon: Plane, details: 'United 542 to Chicago', walkTime: '4 min', status: 'Delayed', hours: 'Active' },
    { id: 'gate-b6', name: 'Gate B6', type: 'gate', x: 135, y: 45, icon: Plane, details: 'Spirit 772 to Las Vegas', walkTime: '3 min', status: 'On Time', hours: 'Active' },
    { id: 'gate-b8', name: 'Gate B8', type: 'gate', x: 150, y: 45, icon: Plane, details: 'Your Departure Gate - AA 1847', walkTime: '2 min', status: 'Boarding 2:45 PM', hours: 'Active' },
    { id: 'gate-b12', name: 'Gate B12', type: 'gate', x: 165, y: 45, icon: Plane, details: 'American 234 to Miami', walkTime: '4 min', status: 'On Time', hours: 'Active' },
    
    // Dining in Food Court
    { id: 'starbucks', name: 'Starbucks', type: 'dining', x: 85, y: 95, icon: Coffee, details: 'Coffee & Pastries', walkTime: '1 min', status: 'Open', hours: '5:00 AM - 11:00 PM', rating: 4.2 },
    { id: 'panda-express', name: 'Panda Express', type: 'dining', x: 95, y: 95, icon: Coffee, details: 'Asian Fast Food', walkTime: '1 min', status: 'Open', hours: '7:00 AM - 9:00 PM', rating: 3.8 },
    { id: 'shake-shack', name: 'Shake Shack', type: 'dining', x: 105, y: 95, icon: Coffee, details: 'Burgers & Shakes', walkTime: '1 min', status: 'Open', hours: '8:00 AM - 10:00 PM', rating: 4.3 },
    { id: 'wolfgang-puck', name: 'Wolfgang Puck', type: 'dining', x: 115, y: 95, icon: Coffee, details: 'Fine Dining Restaurant', walkTime: '2 min', status: 'Open', hours: '11:00 AM - 9:00 PM', rating: 4.6 },
    
    // Shopping
    { id: 'duty-free-a', name: 'Duty Free Shop', type: 'shopping', x: 55, y: 60, icon: ShoppingBag, details: 'Tax-free Shopping - Concourse A', walkTime: '6 min', status: 'Open', hours: '24 Hours', rating: 4.1 },
    { id: 'duty-free-b', name: 'Duty Free Shop', type: 'shopping', x: 145, y: 60, icon: ShoppingBag, details: 'Tax-free Shopping - Concourse B', walkTime: '3 min', status: 'Open', hours: '24 Hours', rating: 4.1 },
    { id: 'newsstand', name: 'Hudson News', type: 'shopping', x: 90, y: 110, icon: ShoppingBag, details: 'Books, Magazines & Snacks', walkTime: '2 min', status: 'Open', hours: '5:30 AM - 11:30 PM', rating: 3.7 },
    { id: 'electronics', name: 'Best Buy Express', type: 'shopping', x: 110, y: 110, icon: ShoppingBag, details: 'Electronics & Accessories', walkTime: '2 min', status: 'Open', hours: '7:00 AM - 10:00 PM', rating: 4.0 },
    
    // Restrooms
    { id: 'restroom-a', name: 'Restrooms', type: 'restroom', x: 33, y: 105, icon: Accessibility, details: 'Concourse A Restrooms', walkTime: '8 min', status: 'Available', hours: '24 Hours' },
    { id: 'restroom-b', name: 'Restrooms', type: 'restroom', x: 167, y: 105, icon: Accessibility, details: 'Concourse B Restrooms', walkTime: '4 min', status: 'Available', hours: '24 Hours' },
    { id: 'restroom-main', name: 'Family Restroom', type: 'restroom', x: 100, y: 110, icon: Accessibility, details: 'Main Terminal Family Facilities', walkTime: '2 min', status: 'Available', hours: '24 Hours' },
    
    // Services
    { id: 'wifi-lounge', name: 'WiFi Lounge', type: 'service', x: 70, y: 95, icon: Wifi, details: 'Free WiFi & Device Charging', walkTime: '3 min', status: 'Open', hours: '24 Hours' },
    { id: 'security-a', name: 'Security Checkpoint A', type: 'service', x: 52, y: 125, icon: ShieldCheck, details: 'TSA Security - Concourse A', walkTime: '8 min', status: 'Open', hours: '24 Hours' },
    { id: 'security-b', name: 'Security Checkpoint B', type: 'service', x: 147, y: 125, icon: ShieldCheck, details: 'TSA Security - Concourse B', walkTime: '5 min', status: 'Open', hours: '24 Hours' },
    { id: 'information', name: 'Information Desk', type: 'service', x: 100, y: 115, icon: MapPin, details: 'Airport Information & Assistance', walkTime: '3 min', status: 'Open', hours: '6:00 AM - 12:00 AM' },
    { id: 'ground-transport', name: 'Ground Transport', type: 'service', x: 100, y: 135, icon: Car, details: 'Taxis, Rideshare & Shuttles', walkTime: '8 min', status: 'Available', hours: '24 Hours' },
  ];

  const filteredPoints = routePoints.filter(point => {
    const matchesSearch = point.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         point.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || point.type === filterType;
    return matchesSearch && matchesFilter && point.type !== 'current';
  });

  const routePaths: RoutePath[] = [
    { from: 'current', to: 'gate-b8', distance: '2 min' },
    { from: 'current', to: 'starbucks', distance: '1 min' },
    { from: 'current', to: 'restroom-main', distance: '2 min' },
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
          <div className="relative rounded-lg border border-gray-200 overflow-hidden" style={{ height: '320px' }}>
            {/* Airport Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='sky' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%2387CEEB;stop-opacity:1' /%3E%3Cstop offset='70%25' style='stop-color:%23E0F6FF;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23F0F8FF;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23sky)'/%3E%3C!-- Runway --%3E%3Crect x='50' y='250' width='300' height='40' fill='%23708090' opacity='0.3'/%3E%3Crect x='60' y='254' width='280' height='2' fill='%23FFFFFF' opacity='0.4'/%3E%3Crect x='60' y='284' width='280' height='2' fill='%23FFFFFF' opacity='0.4'/%3E%3C!-- Aircraft silhouettes --%3E%3Cg opacity='0.15'%3E%3Cellipse cx='120' cy='230' rx='25' ry='8' fill='%23696969'/%3E%3Crect x='108' y='226' width='24' height='8' fill='%23696969'/%3E%3Cellipse cx='280' cy='240' rx='20' ry='6' fill='%23696969'/%3E%3Crect x='270' y='237' width='20' height='6' fill='%23696969'/%3E%3C/g%3E%3C!-- Clouds --%3E%3Cg opacity='0.1'%3E%3Cellipse cx='80' cy='60' rx='30' ry='15' fill='%23FFFFFF'/%3E%3Cellipse cx='100' cy='50' rx='25' ry='12' fill='%23FFFFFF'/%3E%3Cellipse cx='300' cy='80' rx='35' ry='18' fill='%23FFFFFF'/%3E%3Cellipse cx='320' cy='70' rx='28' ry='14' fill='%23FFFFFF'/%3E%3C/g%3E%3C/svg%3E")`,
                opacity: '0.3'
              }}
            ></div>
            
            {/* Semi-transparent overlay for content readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 to-gray-50/80"></div>
            
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 150">
              {/* Background grid */}
              <defs>
                <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
                  <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#E5E7EB" strokeWidth="0.3" opacity="0.2"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              
              {/* Terminal Building Structure */}
              <rect x="20" y="30" width="160" height="90" fill="#F3F4F6" stroke="#9CA3AF" strokeWidth="1" rx="3" />
              
              {/* Concourse Areas */}
              <rect x="25" y="35" width="75" height="35" fill="#E5E7EB" stroke="#6B7280" strokeWidth="0.5" rx="2" />
              <text x="62" y="55" textAnchor="middle" className="text-xs fill-gray-600" style={{ fontSize: '4px' }}>Concourse A</text>
              
              <rect x="105" y="35" width="70" height="35" fill="#E5E7EB" stroke="#6B7280" strokeWidth="0.5" rx="2" />
              <text x="140" y="55" textAnchor="middle" className="text-xs fill-gray-600" style={{ fontSize: '4px' }}>Concourse B</text>
              
              <rect x="25" y="80" width="150" height="35" fill="#E5E7EB" stroke="#6B7280" strokeWidth="0.5" rx="2" />
              <text x="100" y="100" textAnchor="middle" className="text-xs fill-gray-600" style={{ fontSize: '4px' }}>Main Terminal</text>
              
              {/* Walkways */}
              <path d="M 62 70 L 140 70" stroke="#D1D5DB" strokeWidth="3" />
              <path d="M 62 75 L 140 75" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="2,1" />
              
              <path d="M 100 80 L 100 120" stroke="#D1D5DB" strokeWidth="3" />
              <path d="M 105 80 L 105 120" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="2,1" />
              
              {/* Security Areas */}
              <rect x="40" y="120" width="25" height="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.5" rx="1" />
              <text x="52" y="125" textAnchor="middle" className="text-xs fill-amber-700" style={{ fontSize: '3px' }}>Security</text>
              
              <rect x="135" y="120" width="25" height="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="0.5" rx="1" />
              <text x="147" y="125" textAnchor="middle" className="text-xs fill-amber-700" style={{ fontSize: '3px' }}>Security</text>
              
              {/* Restroom Areas */}
              <rect x="30" y="105" width="8" height="8" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="0.5" rx="1" />
              <rect x="162" y="105" width="8" height="8" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="0.5" rx="1" />
              
              {/* Food Court Areas */}
              <rect x="80" y="90" width="40" height="15" fill="#DCFCE7" stroke="#16A34A" strokeWidth="0.5" rx="1" />
              <text x="100" y="99" textAnchor="middle" className="text-xs fill-green-700" style={{ fontSize: '3px' }}>Food Court</text>
              
              {/* Route paths */}
              {routePaths.map((path, index) => {
                const fromPoint = routePoints.find(p => p.id === path.from);
                const toPoint = routePoints.find(p => p.id === path.to);
                if (!fromPoint || !toPoint) return null;
                
                const isSelected = selectedPoint?.id === toPoint.id;
                
                return (
                  <line
                    key={index}
                    x1={fromPoint.x}
                    y1={fromPoint.y}
                    x2={toPoint.x}
                    y2={toPoint.y}
                    stroke={isSelected ? "#3B82F6" : "#9CA3AF"}
                    strokeWidth={isSelected ? "2" : "1"}
                    strokeDasharray="3,3"
                    opacity={isSelected ? "0.8" : "0.4"}
                  />
                );
              })}
              
              {/* Route points */}
              {routePoints.map((point) => {
                const isVisible = point.type === 'current' || filteredPoints.some(p => p.id === point.id) || selectedPoint?.id === point.id;
                if (!isVisible) return null;
                
                const isSelected = selectedPoint?.id === point.id;
                
                return (
                  <g 
                    key={point.id} 
                    className="cursor-pointer" 
                    onClick={() => setSelectedPoint(point.type === 'current' ? null : point)}
                    data-testid={`map-point-${point.id}`}
                  >
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={point.type === 'current' ? "4" : isSelected ? "3.5" : "2.5"}
                      className={`${getPointColor(point.type)} ${getPointBorderColor(point.type)} stroke-2 hover:opacity-75 transition-all`}
                      style={{ filter: isSelected ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' : 'none' }}
                    />
                    
                    {/* Point labels */}
                    <text
                      x={point.x}
                      y={point.y - (point.type === 'current' ? 8 : 6)}
                      textAnchor="middle"
                      className={`text-xs font-medium ${isSelected ? 'fill-blue-700' : 'fill-gray-700'}`}
                      style={{ fontSize: '3px' }}
                    >
                      {point.name}
                    </text>
                    
                    {/* Current location indicator */}
                    {point.type === 'current' && (
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r="6"
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth="1.5"
                        opacity="0.6"
                      >
                        <animate
                          attributeName="r"
                          values="6;8;6"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                    
                    {/* Selection highlight */}
                    {isSelected && point.type !== 'current' && (
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r="5"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="1.5"
                        opacity="0.7"
                      >
                        <animate
                          attributeName="r"
                          values="5;7;5"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                      </circle>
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
              <span className="text-blue-600 font-medium">2 min walk</span>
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
              <span className="text-green-600 font-medium">1 min walk</span>
            </button>
            <button 
              className="w-full flex justify-between items-center text-left hover:bg-orange-100 p-2 rounded transition-colors"
              onClick={() => setSelectedPoint(routePoints.find(p => p.id === 'restroom-main') || null)}
              data-testid="quick-restroom-button"
            >
              <div className="flex items-center text-orange-800">
                <Accessibility className="w-4 h-4 mr-2" />
                <span>Nearest Restroom</span>
              </div>
              <span className="text-orange-600 font-medium">2 min walk</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}