import { Car } from "lucide-react";
import type { Traffic } from "@shared/schema";

interface TrafficCardProps {
  traffic: Traffic;
}

export default function TrafficCard({ traffic }: TrafficCardProps) {
  const getStatusColor = (status: string) => {
    if (status.toLowerCase().includes("light")) return "text-green-600";
    if (status.toLowerCase().includes("moderate")) return "text-yellow-600";
    return "text-red-600";
  };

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
