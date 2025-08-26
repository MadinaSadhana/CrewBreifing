import { useState } from "react";
import { ArrowLeft, CheckCircle, Circle, AlertTriangle, Clock } from "lucide-react";
import { useLocation } from "wouter";

export default function Checklist() {
  const [, setLocation] = useLocation();
  const [completedItems, setCompletedItems] = useState<string[]>([]);

  const toggleItem = (itemId: string) => {
    setCompletedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const checklistSections = [
    {
      id: "preflight",
      title: "Pre-Flight Inspection",
      priority: "high",
      items: [
        { id: "weather", text: "Review weather conditions and forecasts" },
        { id: "notams", text: "Check NOTAMs for departure and arrival airports" },
        { id: "fuel", text: "Verify fuel quantity and quality" },
        { id: "weight", text: "Confirm weight and balance calculations" },
        { id: "documents", text: "Ensure all required documents are on board" }
      ]
    },
    {
      id: "cockpit",
      title: "Cockpit Preparation",
      priority: "high",
      items: [
        { id: "seats", text: "Adjust pilot and co-pilot seats" },
        { id: "controls", text: "Check flight controls for proper operation" },
        { id: "instruments", text: "Verify all instruments are operational" },
        { id: "radios", text: "Test radio equipment and set frequencies" },
        { id: "navigation", text: "Program navigation systems and FMS" }
      ]
    },
    {
      id: "systems",
      title: "Aircraft Systems",
      priority: "medium",
      items: [
        { id: "electrical", text: "Check electrical systems and battery" },
        { id: "hydraulic", text: "Verify hydraulic system pressure" },
        { id: "pneumatic", text: "Test pneumatic systems" },
        { id: "engines", text: "Complete engine start procedures" },
        { id: "autopilot", text: "Test autopilot and autothrottle systems" }
      ]
    },
    {
      id: "safety",
      title: "Safety & Emergency",
      priority: "high",
      items: [
        { id: "exits", text: "Verify emergency exits are operational" },
        { id: "equipment", text: "Check emergency equipment availability" },
        { id: "oxygen", text: "Test oxygen system and masks" },
        { id: "fire", text: "Verify fire detection and suppression systems" },
        { id: "crew-briefing", text: "Complete crew safety briefing" }
      ]
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-red-600 bg-red-100";
      case "medium": return "text-orange-600 bg-orange-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const totalItems = checklistSections.reduce((sum, section) => sum + section.items.length, 0);
  const completedCount = completedItems.length;
  const progressPercentage = (completedCount / totalItems) * 100;

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl" data-testid="checklist-page">
      {/* Header */}
      <header className="bg-primary-700 text-white p-4" data-testid="checklist-header">
        <div className="flex items-center mb-4">
          <button 
            onClick={() => setLocation("/")} 
            className="p-2 hover:bg-primary-600 rounded-lg transition-colors mr-3"
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Pre-Flight Checklist</h1>
            <p className="text-primary-100 text-sm">AA 1847 • Boeing 737-800</p>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center text-primary-100">
            <Clock className="w-4 h-4 mr-2" />
            <span className="text-sm">
              {completedCount} of {totalItems} items completed
            </span>
          </div>
          <div className="text-right">
            <div className="text-sm text-primary-100">Progress</div>
            <div className="text-lg font-bold">{Math.round(progressPercentage)}%</div>
          </div>
        </div>
        
        <div className="mt-3 w-full bg-primary-600 rounded-full h-2">
          <div 
            className="bg-white h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </header>

      {/* Checklist Content */}
      <main className="p-4 pb-24" data-testid="checklist-content">
        <div className="space-y-6">
          {checklistSections.map((section) => (
            <div key={section.id} className="bg-white rounded-lg border border-gray-200" data-testid={`section-${section.id}`}>
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">{section.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(section.priority)}`}>
                    {section.priority.toUpperCase()}
                  </span>
                </div>
              </div>
              
              <div className="p-4 space-y-3">
                {section.items.map((item) => {
                  const isCompleted = completedItems.includes(item.id);
                  
                  return (
                    <div 
                      key={item.id}
                      className="flex items-start space-x-3 cursor-pointer"
                      onClick={() => toggleItem(item.id)}
                      data-testid={`checklist-item-${item.id}`}
                    >
                      <div className="mt-0.5">
                        {isCompleted ? (
                          <CheckCircle className="text-green-500 w-5 h-5" />
                        ) : (
                          <Circle className="text-gray-400 w-5 h-5" />
                        )}
                      </div>
                      <span className={`text-sm ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Safety Notice */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4" data-testid="safety-notice">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="text-yellow-600 w-5 h-5 mt-0.5" />
            <div>
              <h4 className="font-medium text-yellow-900 mb-1">Safety Reminder</h4>
              <p className="text-sm text-yellow-800">
                All checklist items must be completed before departure. 
                Do not proceed if any critical systems show abnormal indications.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200 p-4">
        {progressPercentage === 100 ? (
          <button 
            onClick={() => setLocation("/")}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center"
            data-testid="button-complete-checklist"
          >
            <CheckCircle className="mr-2 w-4 h-4" />
            Checklist Complete - Ready for Departure
          </button>
        ) : (
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">
              Complete all items above to proceed
            </p>
            <button 
              onClick={() => setLocation("/")}
              className="w-full bg-gray-300 text-gray-600 py-3 px-4 rounded-lg font-semibold cursor-not-allowed"
              disabled
              data-testid="button-incomplete-checklist"
            >
              {completedCount} of {totalItems} Items Remaining
            </button>
          </div>
        )}
      </div>
    </div>
  );
}