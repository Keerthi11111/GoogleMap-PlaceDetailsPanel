export default function PhotoGallery({ photos}) {
    return (
        <div className="flex gap-3 overflow-x-auto px-5 py-3 no-scrollbar">
            {photos.map((photo, index) => (
                <img
                    key={index}
                    src={`${photo}?auto=format&fit=crop&w=800&q=60`}
                    alt="place"
                    className="h-40 min-w-[300px] rounded-2xl object-cover flex-shrink-0"
                />
            ))}
        </div>
    );
}