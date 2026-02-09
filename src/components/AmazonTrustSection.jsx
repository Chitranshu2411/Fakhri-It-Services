import React from 'react';

const AmazonTrustSection = () => {
    // Array of placeholder logos. 
    // In a real application, replace these URLs with your actual brand logo assets.
    const brands = [
        { name: "Brand One", logo: "src/assets/images/brand1.webp" },
        { name: "Brand Two", logo: "src/assets/images/brand2.webp" },
        { name: "Brand Three", logo: "src/assets/images/brand3.webp" },
        { name: "Brand Four", logo: "src/assets/images/brand4.avif" },
        { name: "Brand Five", logo: "src/assets/images/brand5.avif" },
        { name: "Brand Six", logo: "src/assets/images/brand6.avif" },
        { name: "Brand Seven", logo: "src/assets/images/amazon.png" },
        { name: "Brand Eight", logo: "src/assets/images/grofers.png" },
    ];

    return (
        <section className="py-10 bg-white overflow-hidden">
            {/* Inject custom keyframes for the marquee animation */}
            <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

            <div className="container mx-auto px-4 mb-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    Amazon Sellers Trust Us
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Since 2018, we have supported over <span className="font-semibold text-[#880808]">6000+ sellers</span> in launching and boosting their businesses on Amazon
                </p>
            </div>

            <div className="relative w-full max-w-7xl mx-auto">
                {/* Gradient Masks for smooth fade effect on edges */}
                <div className="absolute top-0 left-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
                <div className="absolute top-0 right-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>

                {/* Marquee Container */}
                <div className="flex w-full overflow-hidden">
                    {/* Track - Width must accommodate duplicate items. 
              We use a tailored width or just let flex expand. 
              Translating -50% of the total width of the inner container (which has 2 sets) 
              creates the seamless loop. */}
                    <div className="animate-marquee flex flex-nowrap items-center w-max">
                        {/* First Set of Logos */}
                        {brands.map((brand, index) => (
                            <div
                                key={`logo-1-${index}`}
                                className="flex items-center justify-center mx-8 w-[100px] md:w-[140px] opacity-80 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                            >
                                <img
                                    src={brand.logo}
                                    alt={brand.name}
                                    className="w-full h-auto object-contain transition-all duration-300"
                                />
                            </div>
                        ))}

                        {/* Duplicate Set of Logos for Seamless Loop */}
                        {brands.map((brand, index) => (
                            <div
                                key={`logo-2-${index}`}
                                className="flex items-center justify-center mx-8 w-[100px] md:w-[140px] opacity-80 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                            >
                                <img
                                    src={brand.logo}
                                    alt={brand.name}
                                    className="w-full h-auto object-contain transition-all duration-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AmazonTrustSection;
