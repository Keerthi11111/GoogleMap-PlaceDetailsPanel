export default function LoadingSkeleton() {
    return (
        <div className="animate-pulse">
            <div className="flex gap-2 p-3">
                <div className="h-40 w-2/3 bg-gray-200 rounded-xl" />
                <div className="h-40 w-1/3 bg-gray-200 rounded-xl" />
            </div>

            <div className="p-5 space-y-6">
                <div className="space-y-2">
                    <div className="h-6 bg-gray-200 rounded w-1/2" />
                    <div className="h-4 bg-gray-200 rounded w-1/4" />
                </div>

                <div className="flex items-center gap-3">
                    <div className="h-4 w-16 bg-gray-200 rounded" />
                    <div className="h-4 w-16 bg-gray-200 rounded" />
                    <div className="h-4 w-16 bg-gray-200 rounded" />
                </div>

                <div className="flex gap-6 border-b pb-3">
                    <div className="h-4 w-16 bg-gray-200 rounded" />
                    <div className="h-4 w-16 bg-gray-200 rounded" />
                    <div className="h-4 w-16 bg-gray-200 rounded" />
                    <div className="h-4 w-16 bg-gray-200 rounded" />
                </div>

                <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-4 bg-gray-200 rounded w-5/6" />
                </div>

                <div className="space-y-3">
                    <div className="h-5 bg-gray-200 rounded w-1/4" />
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                </div>

                <div className="space-y-3">
                    <div className="h-5 bg-gray-200 rounded w-1/4" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                </div>
            </div>
        </div>
    );
}