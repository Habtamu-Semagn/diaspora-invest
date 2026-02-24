import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const showcaseSlides = [
    {
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        title: 'Modern Home Construction',
        description: 'Build your dream home in Ethiopia with our verified contractors and milestone-based payment system.',
    },
    {
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        title: 'Agricultural Development',
        description: 'Invest in farmland and agricultural projects with real-time monitoring and expert local partners.',
    },
    {
        image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        title: 'Commercial Properties',
        description: 'Develop hotels, office buildings, and commercial spaces with complete transparency.',
    },
    {
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        title: 'Business Setup',
        description: 'Start your business in Ethiopia with our comprehensive registration and setup services.',
    },
];

const tabs = [
    'Home Construction',
    'Agriculture',
    'Commercial',
    'Business Setup',
];

export function Showcase() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % showcaseSlides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + showcaseSlides.length) % showcaseSlides.length);
    };

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Our Projects
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Explore some of the successful projects completed through our platform
                    </p>
                </div>

                {/* Tabs - Full Width */}
                <div className="mb-8">
                    <div className="flex border-b border-gray-200">
                        {tabs.map((tab, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className="flex-1 py-4 text-sm font-medium transition-colors cursor-pointer"
                            >
                                <span className={index === currentSlide ? 'text-emerald-600' : 'text-gray-500 hover:text-gray-700'}>
                                    {tab}
                                </span>
                            </button>
                        ))}
                    </div>
                    {/* Active Line Indicator */}
                    <div className="h-0.5 bg-gray-200 relative">
                        <div
                            className="absolute h-full bg-emerald-600 transition-all duration-300"
                            style={{
                                width: '25%',
                                left: `${currentSlide * 25}%`,
                            }}
                        />
                    </div>
                </div>

                {/* Showcase Container */}
                <div className="relative overflow-hidden rounded-lg h-[400px]">
                    {/* Slides */}
                    {showcaseSlides.map((slide, index) => {
                        let transform = 'translate-x-full';
                        if (index === currentSlide) {
                            transform = 'translate-x-0';
                        } else if (index < currentSlide) {
                            transform = '-translate-x-full';
                        }

                        return (
                            <div
                                key={index}
                                className={`absolute inset-0 transition-transform duration-500 ease-in-out ${transform}`}
                            >
                                {/* Image Container */}
                                <div className="relative w-full h-full">
                                    <img
                                        src={slide.image}
                                        alt={slide.title}
                                        className="w-full h-full object-cover"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                                    {/* Content on Image */}
                                    <div className="absolute bottom-0 left-0 right-0 p-8">
                                        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                                            {slide.title}
                                        </h3>
                                        <p className="text-gray-200 max-w-xl">
                                            {slide.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {/* Previous Button */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg p-3 rounded-full transition-colors cursor-pointer"
                        aria-label="Previous slide"
                    >
                        <ChevronLeft className="size-8 text-gray-800" />
                    </button>

                    {/* Next Button */}
                    <button
                        onClick={nextSlide}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg p-3 rounded-full transition-colors cursor-pointer"
                        aria-label="Next slide"
                    >
                        <ChevronRight className="size-8 text-gray-800" />
                    </button>
                </div>

                {/* Slide Indicators */}
                <div className="flex justify-center gap-2 mt-6">
                    {showcaseSlides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${index === currentSlide ? 'bg-emerald-600' : 'bg-gray-300'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
