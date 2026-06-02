function ThirdSection() {
    return (
        <div className="px-16 py-20 max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

                {/* Left - Main Title */}
                <div className="flex flex-col gap-6">
                    <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                        4 Ways to build <br />your savings
                    </h1>
                    <p className="text-gray-500 text-base leading-relaxed">
                        Earn 5%-15% when you save with any <br />of these Piggyvest plans
                    </p>
                    {/* Desktop button */}
                    <button className="hidden lg:inline-block w-fit px-8 py-3 text-sm font-semibold text-white bg-red-500 rounded-full hover:bg-red-600 transition-colors duration-200 shadow-md">
                        Start Saving
                    </button>
                    {/* Mobile button */}
                    <button className="inline-block lg:hidden w-full px-8 py-3 text-sm font-semibold text-white bg-red-500 rounded-full hover:bg-red-600 transition-colors duration-200 shadow-md">
                        Start Saving
                    </button>
                </div>

                {/* Right - Feature Cards Grid */}
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {/* Feature Card 1 */}
                    <div className="bg-gray-100 p-6 rounded-lg">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Feature 1</h3>
                        <p className="text-gray-500">
                            Description of feature 1...
                        </p>
                    </div>
                    {/* Feature Card 2 */}
                    <div className="bg-gray-100 p-6 rounded-lg">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Feature 2</h3>
                        <p className="text-gray-500">
                            Description of feature 2...
                        </p>
                    </div>
                    {/* Feature Card 3 */}
                    <div className="bg-gray-100 p-6 rounded-lg">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Feature 3</h3>
                        <p className="text-gray-500">
                            Description of feature 3...
                        </p>
                    </div>
                    {/* Feature Card 4 */}
                    <div className="bg-gray-100 p-6 rounded-lg">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Feature 4</h3>
                        <p className="text-gray-500">
                            Description of feature 4...
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ThirdSection;