import securityImg from "../../assets/security.png";

function SecondSection() {
    return (
        <div className="flex flex-col lg:flex-row items-center justify-between px-16 py-20 gap-12 max-w-6xl mx-auto">
            
            {/* Image Left */}
            <div className="flex-1 flex justify-center">
                <img 
                    src={securityImg} 
                    alt="security" 
                    className="w-full max-w-md object-contain"
                />
            </div>

            {/* Content Right */}
            <div className="flex-1 flex flex-col gap-6">
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                    Your Security is our priority
                </h1>
                <p className="text-gray-500 text-base leading-relaxed">
                    Piggyvest use the highest level of security...
                </p>
                <div>
                    <a 
                        href="" 
                        className="inline-block px-8 py-3 text-sm font-semibold text-white bg-red-500 rounded-full hover:bg-red-600 transition-colors duration-200 shadow-md"
                    >
                        Learn More
                    </a>
                </div>
            </div>

        </div>
    );
}

export default SecondSection;