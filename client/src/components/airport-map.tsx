import { MapPin, Plane, Coffee, ShoppingBag, Wifi, Car, Accessibility, ShieldCheck } from "lucide-react";

interface RoutePoint {
  id: string;
  name: string;
  type: 'gate' | 'dining' | 'shopping' | 'restroom' | 'service' | 'current';
  x: number;
  y: number;
  icon: any;
  details: string;
}

interface RoutePath {
  from: string;
  to: string;
  distance: string;
}

export default function AirportMap() {
  const routePoints: RoutePoint[] = [
    // Current location
    { id: 'current', name: 'You Are Here', type: 'current', x: 50, y: 50, icon: MapPin, details: 'Terminal 2 Main Concourse' },
    
    // Gates
    { id: 'gate-b8', name: 'Gate B8', type: 'gate', x: 120, y: 30, icon: Plane, details: 'Your Departure Gate - AA 1847' },
    { id: 'gate-b10', name: 'Gate B10', type: 'gate', x: 130, y: 35, icon: Plane, details: '2 min walk' },
    { id: 'gate-b6', name: 'Gate B6', type: 'gate', x: 110, y: 25, icon: Plane, details: '3 min walk' },
    
    // Dining
    { id: 'starbucks', name: 'Starbucks', type: 'dining', x: 80, y: 35, icon: Coffee, details: 'Coffee & Pastries - 3 min walk' },
    { id: 'food-court', name: 'Food Court', type: 'dining', x: 90, y: 65, icon: Coffee, details: 'Multiple Options - 4 min walk' },
    { id: 'wolfgang-puck', name: 'Wolfgang Puck', type: 'dining', x: 70, y: 70, icon: Coffee, details: 'Restaurant - 5 min walk' },
    
    // Shopping
    { id: 'duty-free', name: 'Duty Free', type: 'shopping', x: 60, y: 40, icon: ShoppingBag, details: 'Tax-free Shopping - 2 min walk' },
    { id: 'gift-shop', name: 'LAX Gift Shop', type: 'shopping', x: 100, y: 80, icon: ShoppingBag, details: 'Souvenirs - 6 min walk' },
    
    // Restrooms & Services
    { id: 'restroom-1', name: 'Restrooms', type: 'restroom', x: 40, y: 45, icon: Accessibility, details: 'Near Security - 1 min walk' },
    { id: 'restroom-2', name: 'Restrooms', type: 'restroom', x: 110, y: 55, icon: Accessibility, details: 'Near Gates - 4 min walk' },
    { id: 'wifi-lounge', name: 'WiFi Lounge', type: 'service', x: 85, y: 50, icon: Wifi, details: 'Free WiFi & Charging - 3 min walk' },
    { id: 'security', name: 'Security Exit', type: 'service', x: 30, y: 50, icon: ShieldCheck, details: 'Exit Security - 2 min walk' },
    { id: 'ground-transport', name: 'Ground Transport', type: 'service', x: 20, y: 70, icon: Car, details: 'Taxis & Rideshare - 8 min walk' },
  ];

  const routePaths: RoutePath[] = [
    { from: 'current', to: 'gate-b8', distance: '5 min' },
    { from: 'current', to: 'starbucks', distance: '3 min' },
    { from: 'current', to: 'duty-free', distance: '2 min' },
    { from: 'current', to: 'restroom-1', distance: '1 min' },
    { from: 'current', to: 'wifi-lounge', distance: '3 min' },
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
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
        <MapPin className="w-5 h-5 mr-2 text-blue-600" />
        Terminal Route Map
      </h4>
      
      {/* Map Container */}
      <div className="relative bg-gray-50 rounded-lg border border-gray-200 overflow-hidden" style={{ height: '280px' }}>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 150 100">
          {/* Route paths - dashed lines connecting current location to key points */}
          {routePaths.map((path, index) => {
            const fromPoint = routePoints.find(p => p.id === path.from);
            const toPoint = routePoints.find(p => p.id === path.to);
            if (!fromPoint || !toPoint) return null;
            
            return (
              <line
                key={index}
                x1={fromPoint.x}
                y1={fromPoint.y}
                x2={toPoint.x}
                y2={toPoint.y}
                stroke="#9CA3AF"
                strokeWidth="1"
                strokeDasharray="3,3"
                opacity="0.6"
              />
            );
          })}
          
          {/* Route points */}
          {routePoints.map((point) => (
            <g key={point.id} className="cursor-pointer">
              <circle
                cx={point.x}
                cy={point.y}
                r={point.type === 'current' ? "4" : "3"}
                className={`${getPointColor(point.type)} ${getPointBorderColor(point.type)} stroke-2 hover:opacity-75`}
              />
              
              {/* Point labels */}
              <text
                x={point.x}
                y={point.y - 8}
                textAnchor="middle"
                className="text-xs font-medium fill-gray-700"
                style={{ fontSize: '4px' }}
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
                  strokeWidth="1"
                  opacity="0.5"
                >
                  <animate
                    attributeName="r"
                    values="6;8;6"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}
            </g>
          ))}
        </svg>
      </div>
      
      {/* Legend */}
      <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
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
      <div className="mt-4 bg-blue-50 p-3 rounded-lg">
        <h5 className="font-medium text-blue-900 mb-2">Quick Routes</h5>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center">
            <div className="flex items-center text-blue-800">
              <Plane className="w-4 h-4 mr-2" />
              <span>To Your Gate (B8)</span>
            </div>
            <span className="text-blue-600 font-medium">5 min walk</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center text-green-800">
              <Coffee className="w-4 h-4 mr-2" />
              <span>To Starbucks</span>
            </div>
            <span className="text-green-600 font-medium">3 min walk</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center text-orange-800">
              <Accessibility className="w-4 h-4 mr-2" />
              <span>To Nearest Restroom</span>
            </div>
            <span className="text-orange-600 font-medium">1 min walk</span>
          </div>
        </div>
      </div>
    </div>
  );
}