import { Car, MapPin, Clock, AlertTriangle, Bus, DollarSign, Route } from "lucide-react";
import type { Traffic } from "@shared/schema";

interface TrafficCardProps {
  traffic: Traffic;
  isMinimal?: boolean;
}

export default function TrafficCard({ traffic, isMinimal = false }: TrafficCardProps) {
  const getStatusColor = (status: string) => {
    if (status.toLowerCase().includes("light")) return "text-green-600";
    if (status.toLowerCase().includes("moderate")) return "text-yellow-600";
    return "text-red-600";
  };

  const getIncidentColor = (incidents: string) => {
    if (incidents.toLowerCase().includes("no")) return "text-green-600";
    if (incidents.toLowerCase().includes("minor")) return "text-yellow-600";
    return "text-red-600";
  };

  if (isMinimal) {
    return (
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100" data-testid="traffic-card">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium text-gray-900">Commute Time</h3>
          <Car className="text-gray-500 w-5 h-5" />
        </div>
        <p className="text-2xl font-bold text-gray-900" data-testid="commute-duration">
          {traffic.duration}
        </p>
        <p className={`text-sm ${getStatusColor(traffic.status)}`} data-testid="traffic-status">
          {traffic.status}
        </p>
        <p className="text-xs text-gray-500 mt-1" data-testid="traffic-destination">
          To {traffic.destination}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100" data-testid="traffic-card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium text-gray-900">Traffic & Transportation</h3>
        <Car className="text-gray-500 w-5 h-5" />
      </div>
      
      {/* Primary route */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-2xl font-bold text-gray-900" data-testid="commute-duration">
            {traffic.duration}
          </p>
          {traffic.distance && (
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-4 h-4 mr-1" />
              <span>{traffic.distance}</span>
            </div>
          )}
        </div>
        
        <p className={`text-sm font-medium ${getStatusColor(traffic.status)}`} data-testid="traffic-status">
          {traffic.status}
        </p>
        
        {traffic.route && (
          <div className="flex items-center text-xs text-gray-600 mt-1">
            <Route className="w-3 h-3 mr-1" />
            <span>{traffic.route}</span>
          </div>
        )}
        
        <p className="text-xs text-gray-500 mt-1" data-testid="traffic-destination">
          To {traffic.destination}
        </p>
      </div>

      {/* Incidents */}
      {traffic.incidents && (
        <div className="mb-3 pb-3 border-b border-gray-100">
          <div className="flex items-center text-xs">
            <AlertTriangle className="w-3 h-3 mr-1 text-orange-500" />
            <span className={getIncidentColor(traffic.incidents)}>{traffic.incidents}</span>
          </div>
        </div>
      )}

      {/* Alternative options */}
      <div className="space-y-2">
        {traffic.alternativeRoute && traffic.alternativeDuration && (
          <div className="bg-gray-50 p-2 rounded text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="font-medium text-gray-700">Alternative Route</span>
              <div className="flex items-center text-gray-600">
                <Clock className="w-3 h-3 mr-1" />
                <span>{traffic.alternativeDuration}</span>
              </div>
            </div>
            <p className="text-gray-600">{traffic.alternativeRoute}</p>
          </div>
        )}
        
        {traffic.publicTransitOption && traffic.publicTransitDuration && (
          <div className="bg-blue-50 p-2 rounded text-xs">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center">
                <Bus className="w-3 h-3 mr-1 text-blue-600" />
                <span className="font-medium text-blue-700">Public Transit</span>
              </div>
              <div className="flex items-center text-blue-600">
                <Clock className="w-3 h-3 mr-1" />
                <span>{traffic.publicTransitDuration}</span>
              </div>
            </div>
            <p className="text-blue-600">{traffic.publicTransitOption}</p>
          </div>
        )}
        
        {traffic.estimatedCost && (
          <div className="flex items-center justify-between text-xs text-gray-600 pt-2 border-t border-gray-100">
            <div className="flex items-center">
              <DollarSign className="w-3 h-3 mr-1" />
              <span>Ride service cost</span>
            </div>
            <span className="font-medium">{traffic.estimatedCost}</span>
          </div>
        )}
      </div>
    </div>
  );
}
