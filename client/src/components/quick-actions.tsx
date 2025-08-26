import { ClipboardList, Users, AlertTriangle, Headphones, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";

export default function QuickActions() {
  const [, setLocation] = useLocation();

  const actions = [
    {
      id: "checklist",
      title: "Pre-flight Checklist",
      description: "Review safety procedures",
      icon: ClipboardList,
      color: "text-green-600",
      path: "/checklist",
    },
    {
      id: "crew",
      title: "Crew Information",
      description: "View team details",
      icon: Users,
      color: "text-blue-600",
      path: "/crew",
    },
    {
      id: "notams",
      title: "NOTAMs",
      description: "Flight notices",
      icon: AlertTriangle,
      color: "text-orange-600",
      path: "/notams",
    },
    {
      id: "dispatch",
      title: "Contact Dispatch",
      description: "24/7 support",
      icon: Headphones,
      color: "text-purple-600",
      path: "/dispatch",
    },
  ];

  return (
    <div className="px-4 mb-6" data-testid="quick-actions">
      <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => setLocation(action.path)}
              className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 text-left hover:shadow-md transition-shadow"
              data-testid={`button-${action.id}`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`${action.color} text-lg w-5 h-5`} />
                <ChevronRight className="text-gray-400 text-sm w-4 h-4" />
              </div>
              <h4 className="font-medium text-gray-900" data-testid={`action-title-${action.id}`}>
                {action.title}
              </h4>
              <p className="text-sm text-gray-600" data-testid={`action-description-${action.id}`}>
                {action.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
