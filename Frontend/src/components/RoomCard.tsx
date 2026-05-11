import { useState, useRef, useEffect } from "react";
import { Users, Lock } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface RoomCardProps {
  room: {
    _id: string;
    name: string;
    description?: string;
    type?: string;
    capacity?: number;
    features?: string[];
    images: string[];
    available?: boolean;
    icon?: React.ReactNode;
  };
  onReserve: (roomId: string) => void;
}

export function RoomCard({ room, onReserve }: RoomCardProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  // Safety check: Ensure we have at least one valid image or use a placeholder
  const displayImages = (room.images && room.images.length > 0)
    ? room.images
    : ['/images/placeholder.jpg'];

  const totalSlides = displayImages.length;
  const isSliderActive = totalSlides > 1;

  // Removed auto-slide functionality to prevent performance lag (no continuous setIntervals).

  // Update DOM transform when currentSlide changes
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
  }, [currentSlide]);

  const nextSlide = () => {
    if (!isSliderActive) return;
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    if (!isSliderActive) return;
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    <Card
      className={`overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all h-full flex flex-col ${(room.available !== false)
        ? "bg-white border-amber-100"
        : "bg-slate-50 border-slate-200 opacity-75"
        }`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* --- SLIDER SECTION MATCHING USER REQUEST --- */}
      {/* --- SLIDER SECTION MATCHING USER REQUEST --- */}
      {/* --- REFACTORED SLIDER SECTION: FULL WIDTH --- */}
      <div className="relative h-48 w-full group bg-slate-100 overflow-hidden">
        {/* Slider Window */}
        <div
          ref={sliderRef}
          className="flex transition-transform duration-500 ease-in-out h-full w-full"
        >
          {displayImages.map((image, idx) => (
            <div key={idx} className="w-full flex-shrink-0 h-full relative">
              <ImageWithFallback
                src={image}
                alt={`${room.name} slide ${idx + 1}`}
                className="w-full h-full object-cover select-none pointer-events-none"
              />
            </div>
          ))}
        </div>

        {/* --- OVERLAYS --- */}

        {/* Helper gradient for text visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

        {/* Availability Lock */}
        {(room.available === false) && (
          <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center z-20 pointer-events-none">
            <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
              <Lock className="w-6 h-6 text-slate-600" />
            </div>
          </div>
        )}

        {/* Room Icon */}
        {room.icon && (
          <div className="absolute top-3 left-3 z-20 pointer-events-none">
            <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-sm">
              {room.icon}
            </div>
          </div>
        )}

        {/* --- CONTROLS (Overlay) --- */}
        {isSliderActive && (
          <>
            {/* Prev Button */}
            <button
              onClick={(e) => { e.stopPropagation(); prevSlide(); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/30 hover:bg-black/50 rounded-full text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 cursor-pointer z-30"
              aria-label="Previous slide"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => { e.stopPropagation(); nextSlide(); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/30 hover:bg-black/50 rounded-full text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 cursor-pointer z-30"
              aria-label="Next slide"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Modern Indicator Pills */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-30 pointer-events-none">
              {displayImages.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 backdrop-blur-sm shadow-sm ${idx === currentSlide
                      ? "bg-white w-6"
                      : "bg-white/50 w-1.5"
                    }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* --- CARD CONTENT --- */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0 mr-2">
            <h3 className="text-lg font-semibold text-slate-800 mb-1 truncate pl-2" title={room.name}>{room.name}</h3>
            {room.type && (
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 text-xs">
                {room.type}
              </Badge>
            )}
            {room.description && !room.type && (
              <p className="text-sm text-slate-600 mt-1 line-clamp-2 pl-2" title={room.description}>{room.description}</p>
            )}
          </div>
          {room.capacity && (
            <div className="flex items-center gap-1 text-slate-500 bg-slate-100 px-2 py-1 rounded-md flex-shrink-0">
              <Users className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">{room.capacity}</span>
            </div>
          )}
        </div>

        {/* Features List */}
        {room.features && room.features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4 max-h-16 overflow-hidden">
            {room.features.slice(0, 4).map((feature, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-slate-100 text-slate-600 border-0 text-[10px] px-2 py-0.5"
              >
                {feature}
              </Badge>
            ))}
            {room.features.length > 4 && (
              <Badge variant="secondary" className="bg-slate-50 text-slate-400 text-[10px] px-1.5 border-0">+{room.features.length - 4}</Badge>
            )}
          </div>
        )}

        {/* Reserve Button */}
        <div className="mt-auto pt-2">
          <Button
            onClick={() => onReserve(room._id)}
            disabled={room.available === false}
            className={`w-full rounded-full h-10 shadow-sm transition-all text-sm font-medium ${(room.available !== false)
              ? "bg-amber-600 hover:bg-amber-700 text-white hover:shadow-md active:scale-[0.98]" // Removed active styling from button if disabled
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }`}
          >
            {(room.available !== false) ? "Reserve Room" : "Unavailable"}
          </Button>
        </div>
      </div>
    </Card>
  );
}