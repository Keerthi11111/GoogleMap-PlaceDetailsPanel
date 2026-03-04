import { useState } from "react";
import { MapPin, Globe, Phone, Ban } from "lucide-react";
import { motion } from "framer-motion";
import PhotoGallery from "./PhotoGallery";
import TimingsSection from "./TimingsSection";
import RatingStars from "./RatingStar";


const placeData = {
    name: "PABBA'S",
    kannadaName: "ಪಬ್ಬಾಸ್",
    rating: 4.6,
    totalRatings: 45035,
    address: "Lalbagh, Mangaluru, Karnataka 575003",
    category: "Ice cream shop",
    priceRange: "₹50 - ₹500",
    description:
        "Iconic ice cream parlour serving a wide variety of sundaes & treats in a buzzy, cafe-style setup.",
    services: ["Dine-in", "Takeaway", "No-contact delivery"],
    status: "Open · Closes 9 pm",
    website: "https://idealicecream.com",
    phone: "0824 245 7925",
    plusCode: "VRPQ+H8 Mangaluru, Karnataka",
    timings: {
        Monday: "8:00 AM – 10:00 PM",
        Tuesday: "8:00 AM – 10:00 PM",
        Wednesday: "8:00 AM – 10:00 PM",
        Thursday: "8:00 AM – 10:00 PM",
        Friday: "8:00 AM – 11:00 PM",
        Saturday: "9:00 AM – 11:00 PM",
        Sunday: "9:00 AM – 09:00 PM",
    },
    photos: [
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
        "https://images.unsplash.com/photo-1498654896293-37aacf113fd9",
        "https://images.unsplash.com/photo-1521017432531-fbd92d768814",
    ],
    menuImages: [
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e",
        "https://images.unsplash.com/photo-1527515545081-5db817172677",
    ],
    reviewsData: [
        {
            name: "Kavana TN",
            reviewsCount: 4,
            photosCount: 3,
            rating: 5,
            time: "a month ago",
            text: "The ice cream was exceptionally good, rich, creamy, and full of flavor. The service was smooth. The overall ambience is pleasant and welcoming.",
            images: [
                "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
                "https://images.unsplash.com/photo-1499636136210-6f4ee915583e",
                "https://images.unsplash.com/photo-1527515545081-5db817172677",
            ],
        },
        {
            name: "Rahul Shetty",
            reviewsCount: 12,
            photosCount: 21,
            rating: 4,
            time: "2 weeks ago",
            text: "Tried the famous Gadbad ice cream and it was amazing. The place gets crowded in the evening but service is quite fast.",
            images: [
                "https://images.unsplash.com/photo-1570197571499-166b36435e9f",
            ],
        },
        {
            name: "Sneha Rao",
            reviewsCount: 7,
            photosCount: 5,
            rating: 5,
            time: "3 months ago",
            text: "One of the best dessert spots in Mangaluru. Loved the caramel and chocolate flavors. Definitely visiting again!",
            images: [
                "https://images.unsplash.com/photo-1551024601-bec78aea704b",
                "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
            ],
        },
    ],
    accessibility: [
        "Wheelchair-accessible car park",
        "Wheelchair-accessible entrance"
    ],
    serviceOptions: [
        "No-contact delivery",
        "Delivery",
        "On-site services",
        "Takeaway",
        "Dine-in"
    ],
    highlights: [
        "Great dessert"
    ],
    popularFor: [
        "Solo dining"
    ],
    Offerings: [
        "Coffee"
    ],
    Diningoptions: [
        "Table service"
    ],
    Amenities: [
        "Restroom"
    ],
    Atmosphere: [
        "Casual",
        "Cozy",
        "Trendy "
    ],
    Crowd: [
        " Groups"
    ],
    Payments: [
        "  Credit cards",
        "Debit cards",
        "NFC mobile payments",
        "Credit cards"
    ],
    Children: [
        "Good for kids"
    ],
    Parking: [
        "Free parking lot",
        "Free street parking",
        "Paid parking lot",
        "Paid street parking"
    ]
};

const tabs = ["Overview", "Menu", "Reviews", "About"];

export default function PlaceContent() {
    const [activeTab, setActiveTab] = useState("Overview");

    return (
        <div className="max-w-4xl mx-auto bg-white">
            <PhotoGallery photos={placeData.photos} />

            <div className="p-5">
                <div>
                    <h1 className="text-2xl font-medium">{placeData.name}</h1>
                    <p className="text-xs text-gray-400 mt-1">
                        {placeData.kannadaName}
                    </p>

                    <div className="flex items-center gap-2 mt-2 text-sm">
                        <div className="flex items-center gap-1 text-yellow-500">
                            <span className="font-medium text-gray-900">
                                {placeData.rating}
                            </span>
                            <RatingStars rating={placeData.rating} />
                        </div>
                        <span className="text-gray-500">
                            ({placeData.totalRatings.toLocaleString()})
                        </span>
                        <span className="text-gray-400">·</span>
                        <span className="text-gray-700">{placeData.priceRange}</span>
                    </div>

                    <span className="text-gray-600 text-sm cursor-pointer">
                        {placeData.category}
                    </span>
                </div>

                <div className="border-b border-gray-300 flex gap-6 text-sm font-medium relative mt-3">                    {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-3 relative ${activeTab === tab
                            ? "text-blue-600"
                            : "text-gray-600 hover:text-gray-900"
                            }`}
                    >
                        {tab}
                        {activeTab === tab && (
                            <motion.div
                                layoutId="underline"
                                className="absolute left-0 right-0 bottom-[1px] h-[2px] bg-blue-600"
                            />
                        )}
                    </button>
                ))}
                </div>

                <div className="pt-4">
                    {activeTab === "Overview" && (
                        <div className="space-y-4 text-sm text-gray-700">
                            <p>{placeData.description}</p>
                            <div className="flex flex-wrap gap-4">
                                {placeData.services.map((service, index) => (
                                    <span
                                        key={index}
                                        className="text-green-600 font-medium"
                                    >
                                        ✓ {service}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-3">
                                <MapPin size={18} />
                                <span>{placeData.address}</span>
                            </div>

                            <div className="flex items-center gap-3 text-green-600">
                                <TimingsSection
                                    status={placeData.status}
                                    timings={placeData.timings}
                                />
                            </div>

                            <div className="flex items-center gap-3">
                                <Globe size={18} />
                                <a
                                    href={placeData.website}
                                    target="_blank"
                                    className="text-blue-600 hover:underline"
                                >
                                    idealicecream.com
                                </a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone size={18} />
                                <span>{placeData.phone}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span> {placeData.plusCode} </span>
                            </div>
                        </div>
                    )}

                    {activeTab === "Menu" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {placeData.menuImages.map((image, index) => (
                                <img
                                    key={index}
                                    src={image}
                                    alt={`Menu ${index + 1}`}
                                    className="w-full h-64 object-cover rounded-lg border border-gray-300"
                                />
                            ))}
                        </div>
                    )}

                    {activeTab === "Reviews" && (
                        <div className="space-y-8">
                            {placeData.reviewsData.map((review, index) => (
                                <div key={index} className="border-b border-gray-300 pb-6">
                                    <div className="flex items-start justify-between">
                                        <div className="flex gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center text-white font-semibold">
                                                {review.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-medium">{review.name}</h4>
                                                <p className="text-xs text-gray-500">
                                                    {review.reviewsCount} reviews · {review.photosCount} photos
                                                </p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <div className="text-yellow-500 text-sm">
                                                        {"⭐".repeat(review.rating)}
                                                    </div>
                                                    <span className="text-xs text-gray-500">
                                                        {review.time}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-700 mt-3 leading-relaxed">
                                        {review.text}
                                    </p>
                                    {review.images.length > 0 && (
                                        <div className="grid grid-cols-2 gap-2 mt-4">
                                            {review.images.map((img, i) => (
                                                <img
                                                    key={i}
                                                    src={img}
                                                    alt="review"
                                                    className="w-full h-32 object-cover rounded-md"
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === "About" && (
                        <div className="pb-6 ">
                            <div className="text-gray-700 text-sm border-b border-gray-300 pb-6">
                                Pabbas is a popular ice cream destination in Mangaluru
                                known for Gadbad ice cream and classic sundaes.
                            </div>
                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Accessibility</span>
                                {placeData.accessibility.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <Ban size={16} className="text-gray-400" />
                                        <span className="text-gray-700 text-sm">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Service options</span>
                                {placeData.serviceOptions.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <span className="text-gray-700 text-sm">
                                            ✓ {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Highlights</span>
                                {placeData.highlights.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <span className="text-gray-700 text-sm">
                                            ✓ {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Popular for</span>
                                {placeData.popularFor.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <span className="text-gray-700 text-sm">
                                            ✓ {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Offerings</span>
                                {placeData.Offerings.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <span className="text-gray-700 text-sm">
                                            ✓ {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Dining options</span>
                                {placeData.Diningoptions.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <span className="text-gray-700 text-sm">
                                            ✓ {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Amenities</span>
                                {placeData.Amenities.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <span className="text-gray-700 text-sm">
                                            ✓ {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Atmosphere</span>
                                {placeData.Atmosphere.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <span className="text-gray-700 text-sm">
                                            ✓ {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Crowd</span>
                                {placeData.Crowd.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <span className="text-gray-700 text-sm">
                                            ✓ {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Payments</span>
                                {placeData.Payments.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <span className="text-gray-700 text-sm">
                                            ✓ {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Children</span>
                                {placeData.Children.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <span className="text-gray-700 text-sm">
                                            ✓ {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-b border-gray-300 pb-6">
                                <span className="font-semibold text-gray-700 mt-3 block">Parking</span>
                                {placeData.Parking.map((item, index) => (
                                    <div key={index} className="flex items-center flex-wrap gap-2 mt-3">
                                        <span className="text-gray-700 text-sm">
                                            ✓ {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}


                </div>
            </div>
        </div>
    );
}