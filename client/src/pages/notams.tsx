import { ArrowLeft, AlertTriangle, Info, MapPin, Clock, Filter } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function Notams() {
  const [, setLocation] = useLocation();
  const [activeFilter, setActiveFilter] = useState("all");

  const notams = [
    {
      id: "LAX001",
      airport: "LAX",
      type: "runway",
      priority: "high",
      title: "Runway 25L Maintenance",
      description: "Runway 25L closed for routine maintenance operations between 02:00-06:00 local time daily.",
      effectiveDate: "2025-01-26",
      expiryDate: "2025-02-15",
      time: "02:00-06:00 Local",
      status: "active"
    },
    {
      id: "LAX002",
      airport: "LAX",
      type: "navigation",
      priority: "medium",
      title: "VOR DME Maintenance",
      description: "LAX VOR DME (110.4) intermittent service interruptions possible during maintenance periods.",
      effectiveDate: "2025-01-25",
      expiryDate: "2025-01-30",
      time: "10:00-14:00 Local",
      status: "active"
    },
    {
      id: "LAX003",
      airport: "LAX",
      type: "facility",
      priority: "low",
      title: "Terminal 4 Construction",
      description: "Construction activities near Terminal 4. Increased ground traffic and potential delays in taxiing.",
      effectiveDate: "2025-01-20",
      expiryDate: "2025-03-01",
      time: "All day",
      status: "active"
    },
    {
      id: "JFK001",
      airport: "JFK",
      type: "runway",
      priority: "medium",
      title: "Taxiway Bravo Restrictions",
      description: "Taxiway Bravo Alpha intersection closed. Use alternate routing via Taxiway Charlie.",
      effectiveDate: "2025-01-26",
      expiryDate: "2025-02-10",
      time: "06:00-18:00 Local",
      status: "active"
    },
    {
      id: "JFK002",
      airport: "JFK",
      type: "weather",
      priority: "high",
      title: "Low Visibility Procedures",
      description: "Category II ILS approaches may be required due to forecasted fog conditions.",
      effectiveDate: "2025-01-26",
      expiryDate: "2025-01-27",
      time: "18:00-08:00 Local",
      status: "warning"
    },
    {
      id: "JFK003",
      airport: "JFK",
      type: "security",
      priority: "medium",
      title: "Enhanced Security Screening",
      description: "Additional security measures in effect. Allow extra time for crew security processing.",
      effectiveDate: "2025-01-25",
      expiryDate: "2025-02-25",
      time: "All day",
      status: "active"
    },
    {
      id: "ROUTE001",
      airport: "ROUTE",
      type: "airspace",
      priority: "high",
      title: "Military Exercise Area",
      description: "Military training exercise in progress. Restricted area R-4808 active. Expect routing changes.",
      effectiveDate: "2025-01-26",
      expiryDate: "2025-01-26",
      time: "10:00-16:00 UTC",
      status: "warning"
    }
  ];

  const filters = [
    { id: "all", label: "All NOTAMs", count: notams.length },
    { id: "high", label: "High Priority", count: notams.filter(n => n.priority === "high").length },
    { id: "LAX", label: "LAX", count: notams.filter(n => n.airport === "LAX").length },
    { id: "JFK", label: "JFK", count: notams.filter(n => n.airport === "JFK").length }
  ];

  const filteredNotams = notams.filter(notam => {
    if (activeFilter === "all") return true;
    if (activeFilter === "high") return notam.priority === "high";
    return notam.airport === activeFilter;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-red-600 bg-red-100 border-red-200";
      case "medium": return "text-orange-600 bg-orange-100 border-orange-200";
      case "low": return "text-gray-600 bg-gray-100 border-gray-200";
      default: return "text-gray-600 bg-gray-100 border-gray-200";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "runway": return "🛬";
      case "navigation": return "📡";
      case "weather": return "🌦️";
      case "security": return "🔒";
      case "facility": return "🏗️";
      case "airspace": return "✈️";
      default: return "ℹ️";
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl" data-testid="notams-page">
      {/* Header */}
      <header className="bg-primary-700 text-white p-4" data-testid="notams-header">
        <div className="flex items-center mb-4">
          <button 
            onClick={() => setLocation("/")} 
            className="p-2 hover:bg-primary-600 rounded-lg transition-colors mr-3"
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">NOTAMs</h1>
            <p className="text-primary-100 text-sm">Flight Notices & Warnings</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-red-300">{notams.filter(n => n.priority === "high").length}</div>
            <div className="text-xs text-primary-100">High Priority</div>
          </div>
          <div>
            <div className="text-lg font-bold">{filteredNotams.length}</div>
            <div className="text-xs text-primary-100">Active NOTAMs</div>
          </div>
          <div>
            <div className="text-lg font-bold">{notams.filter(n => n.status === "warning").length}</div>
            <div className="text-xs text-primary-100">Warnings</div>
          </div>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-200 p-4" data-testid="notams-filters">
        <div className="flex items-center mb-3">
          <Filter className="w-4 h-4 mr-2 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Filter by:</span>
        </div>
        <div className="flex space-x-2 overflow-x-auto">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-3 py-2 rounded-full text-xs font-medium whitespace-nowrap ${
                activeFilter === filter.id
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
              data-testid={`filter-${filter.id}`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>
      </div>

      {/* NOTAMs Content */}
      <main className="p-4 pb-6" data-testid="notams-content">
        <div className="space-y-4">
          {filteredNotams.map((notam) => (
            <div 
              key={notam.id} 
              className={`rounded-lg border-2 p-4 ${getPriorityColor(notam.priority)}`}
              data-testid={`notam-${notam.id}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getTypeIcon(notam.type)}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900" data-testid={`notam-title-${notam.id}`}>
                      {notam.title}
                    </h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-white bg-opacity-70">
                        {notam.airport}
                      </span>
                      <span className="text-xs font-medium uppercase">
                        {notam.priority}
                      </span>
                    </div>
                  </div>
                </div>
                {notam.status === "warning" && (
                  <AlertTriangle className="text-red-500 w-5 h-5" />
                )}
              </div>
              
              <p className="text-sm text-gray-700 mb-3" data-testid={`notam-description-${notam.id}`}>
                {notam.description}
              </p>
              
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1 text-gray-500" />
                  <span className="text-gray-600">{notam.time}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-3 h-3 mr-1 text-gray-500" />
                  <span className="text-gray-600">ID: {notam.id}</span>
                </div>
                <div className="text-gray-600">
                  <span className="font-medium">Effective:</span> {notam.effectiveDate}
                </div>
                <div className="text-gray-600">
                  <span className="font-medium">Expires:</span> {notam.expiryDate}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Information Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4" data-testid="notams-info">
          <div className="flex items-start space-x-3">
            <Info className="text-blue-600 w-5 h-5 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-1">NOTAM Information</h4>
              <p className="text-sm text-blue-800">
                NOTAMs are updated every 30 minutes. Always check for the latest information before departure.
                For questions about specific NOTAMs, contact Flight Operations.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:bg-gray-50 transition-colors">
            <div className="text-sm font-medium text-gray-900">Refresh NOTAMs</div>
            <div className="text-xs text-gray-600">Last updated: 2 min ago</div>
          </button>
          <button className="bg-white border border-gray-200 rounded-lg p-3 text-left hover:bg-gray-50 transition-colors">
            <div className="text-sm font-medium text-gray-900">Contact Dispatch</div>
            <div className="text-xs text-gray-600">For NOTAM clarification</div>
          </button>
        </div>
      </main>
    </div>
  );
}