import handphoneImg from "../../assets/handphone.png";


function FourthSection() {
    return (
        <div className="px-16 py-20 max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                {/* Left - Image */}
                <div className="flex-1 flex justify-center">
                    <img
                        src={handphoneImg}
                        alt="handphoneImage"
                        className="w-full max-w-sm object-contain"
                    />
                </div>

                {/* Right - Content */}
                <div className="flex-1 flex flex-col gap-5">

                    {/* Badge */}
                    <p className="w-fit px-4 py-1.5 text-sm font-semibold text-red-500 bg-red-50 rounded-full border border-red-200">
                        Up to 25% returned
                    </p>

                    {/* Title */}
                    <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                        Access investment <br /> opportunities
                    </h1>

                    {/* Text - Desktop */}
                    <p className="hidden lg:block text-gray-500 text-base leading-relaxed">
                        Invest securely and confidentialy on the go. Grow your <br />
                        money confidently by investing on pre-vetted investment <br />
                        opportunities
                    </p>

                    {/* Text - Mobile */}
                    <p className="block lg:hidden text-gray-500 text-base leading-relaxed">
                        Invest securely and confidentialy on the go. <br />
                        Grow your money confidently by investing on <br />
                        pre-vetted investment opportunities
                    </p>

                    {/* Learn More */}
                    <p className="text-red-500 text-sm font-semibold cursor-pointer hover:underline transition-all duration-200">
                        Learn more about investment →
                    </p>

                </div>
            </div>
        </div>
    );
}

export default FourthSection;