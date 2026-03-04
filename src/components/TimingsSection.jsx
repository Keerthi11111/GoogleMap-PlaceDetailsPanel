import { useState } from "react";
import { Clock } from "lucide-react";

export default function TimingsSection({ status, timings }) {
    const [showTimings, setShowTimings] = useState(false);
    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long",
    });

    return (
        <div className="text-sm">
            <div
                onClick={() => setShowTimings(!showTimings)}
                className="flex items-center gap-2 text-green-600 cursor-pointer"
            >
                <Clock size={18} />
                <span className="text-gray-600">{status}</span>
            </div>

            {showTimings && (
                <div className="mt-3 space-y-1">
                    {Object.entries(timings).map(([day, time]) => (
                        <div
                            key={day}
                            className={`flex justify-between gap-10 ${day === today
                                    ? "font-semibold text-black"
                                    : "text-gray-600"
                                }`}
                        >
                            <span>{day}</span>
                            <span>{time}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}