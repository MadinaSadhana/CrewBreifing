import { Play } from "lucide-react";
import { useLocation } from "wouter";

export default function BottomActionBar() {
  const [, setLocation] = useLocation();

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200 p-4" data-testid="bottom-action-bar">
      <button 
        onClick={() => setLocation("/briefing")}
        className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center"
        data-testid="button-start-briefing"
      >
        <Play className="mr-2 w-4 h-4" />
        Start Today's Briefing
      </button>
    </div>
  );
}
