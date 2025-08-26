import { MapPin, Plane, Car, Coffee, Wifi, ShieldCheck } from "lucide-react";

interface MapArea {
  id: string;
  name: string;
  type: 'terminal' | 'gate' | 'service' | 'parking' | 'transport';
  x: number;
  y: number;
  width: number;
  height: number;
  icon?: any;
  description?: string;
}

export default function AirportMap() {
  const mapAreas: MapArea[] = [
    // Terminals
    { id: 'terminal1', name: 'Terminal 1', type: 'terminal', x: 10, y: 20, width: 80, height: 15 },
    { id: 'terminal2', name: 'Terminal 2', type: 'terminal', x: 10, y: 40, width: 80, height: 15 },
    { id: 'terminal3', name: 'Terminal 3', type: 'terminal', x: 10, y: 60, width: 80, height: 15 },
    
    // Gates
    { id: 'gateA', name: 'Gates A1-A15', type: 'gate', x: 95, y: 22, width: 20, height: 11, icon: Plane, description: 'Domestic Gates' },
    { id: 'gateB', name: 'Gates B1-B20', type: 'gate', x: 95, y: 42, width: 20, height: 11, icon: Plane, description: 'International Gates' },
    { id: 'gateC', name: 'Gates C1-C12', type: 'gate', x: 95, y: 62, width: 20, height: 11, icon: Plane, description: 'Regional Gates' },
    
    // Services
    { id: 'security', name: 'Security Checkpoint', type: 'service', x: 125, y: 20, width: 25, height: 8, icon: ShieldCheck },
    { id: 'food-court', name: 'Food Court', type: 'service', x: 125, y: 35, width: 25, height: 8, icon: Coffee },
    { id: 'wifi-zone', name: 'WiFi Lounge', type: 'service', x: 125, y: 50, width: 25, height: 8, icon: Wifi },
    
    // Parking & Transport
    { id: 'parking', name: 'Short-term Parking', type: 'parking', x: 160, y: 20, width: 30, height: 15, icon: Car },
    { id: 'transport', name: 'Ground Transport', type: 'transport', x: 160, y: 50, width: 30, height: 15, icon: Car },
  ];

  const getAreaColor = (type: string) => {
    switch (type) {
      case 'terminal': return 'bg-blue-100 border-blue-300 text-blue-800';
      case 'gate': return 'bg-green-100 border-green-300 text-green-800';
      case 'service': return 'bg-purple-100 border-purple-300 text-purple-800';
      case 'parking': return 'bg-orange-100 border-orange-300 text-orange-800';
      case 'transport': return 'bg-gray-100 border-gray-300 text-gray-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
        <MapPin className="w-5 h-5 mr-2 text-blue-600" />
        LAX Airport Map
      </h4>
      
      {/* Map Container */}
      <div className="relative bg-gray-50 rounded-lg border border-gray-200 overflow-hidden" style={{ height: '300px' }}>
        {/* Current Location Indicator */}
        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
          <MapPin className="w-3 h-3 mr-1" />
          You are here: Terminal 4
        </div>
        
        {/* Map Areas */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 100">
          {mapAreas.map((area) => (
            <g key={area.id}>
              <rect
                x={area.x}
                y={area.y}
                width={area.width}
                height={area.height}
                className={`${getAreaColor(area.type)} stroke-current stroke-1 hover:opacity-75 cursor-pointer`}
                rx="2"
              />
              <text
                x={area.x + area.width / 2}
                y={area.y + area.height / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs font-medium fill-current"
                style={{ fontSize: '3px' }}
              >
                {area.name}
              </text>
            </g>
          ))}
          
          {/* Walkways */}
          <line x1="10" y1="35" x2="95" y2="35" stroke="#6B7280" strokeWidth="1" strokeDasharray="2,2" />
          <line x1="10" y1="55" x2="95" y2="55" stroke="#6B7280" strokeWidth="1" strokeDasharray="2,2" />
          <line x1="115" y1="20" x2="115" y2="75" stroke="#6B7280" strokeWidth="1" strokeDasharray="2,2" />
          
          {/* Your Current Location */}
          <circle cx="50" cy="85" r="3" fill="#EF4444" />
          <text x="50" y="92" textAnchor="middle" className="text-xs font-bold fill-red-600" style={{ fontSize: '3px' }}>
            Current Location
          </text>
        </svg>
      </div>
      
      {/* Legend */}
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-blue-100 border border-blue-300 rounded mr-2"></div>
          <span>Terminals</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-green-100 border border-green-300 rounded mr-2"></div>
          <span>Gates</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-purple-100 border border-purple-300 rounded mr-2"></div>
          <span>Services</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-orange-100 border border-orange-300 rounded mr-2"></div>
          <span>Parking</span>
        </div>
      </div>
      
      {/* Quick Navigation */}
      <div className="mt-4 bg-blue-50 p-3 rounded-lg">
        <h5 className="font-medium text-blue-900 mb-2">Quick Navigation</h5>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center text-blue-800">
            <Plane className="w-4 h-4 mr-2" />
            <div>
              <p className="font-medium">Your Gate: B8</p>
              <p className="text-xs">Terminal 2, 5 min walk</p>
            </div>
          </div>
          <div className="flex items-center text-blue-800">
            <Coffee className="w-4 h-4 mr-2" />
            <div>
              <p className="font-medium">Nearest Dining</p>
              <p className="text-xs">Food Court, Terminal 2</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}