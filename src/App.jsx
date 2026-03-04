import { useState, useEffect } from "react";
import PlaceContent from "./components/PlaceContent";
import LoadingSkeleton from "./components/LoadingSkeleton";
import MapView from "./components/MapView";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen w-screen flex overflow-hidden">

      {/* LEFT SIDE - DETAILS */}
      <div className="w-full md:w-[420px] bg-white shadow-xl h-full overflow-y-auto border-r z-10">
        {loading ? <LoadingSkeleton /> : <PlaceContent />}
      </div>

      {/* RIGHT SIDE - REAL MAP */}
      <div className="flex-1 h-full">
        <MapView />
      </div>

    </div>
  );
}