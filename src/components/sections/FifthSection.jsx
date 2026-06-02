import backWhite from "../../assets/backWhite.png";
import computerImg from "../../assets/computer.png";


function FifthSection() {
    return (
        <div className="px-16 py-20 bg-gray-900">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">

                {/* Left - Content */}
                <div className="flex-1 flex flex-col gap-6">

                    {/* Title - Desktop */}
                    <h1 className="hidden lg:block text-3xl lg:text-4xl font-bold text-white leading-tight">
                        Meet the saver <br /> of the month!
                    </h1>

                    {/* Title - Mobile */}
                    <h1 className="block lg:hidden text-3xl font-bold text-white leading-tight">
                        Meet the saver of <br />the month!
                    </h1>

                    {/* Text - Desktop */}
                    <p className="hidden lg:block text-gray-400 text-base leading-relaxed">
                        Every month, we shine spotlight on one saver, asking <br />
                        them questions about their saving culture and how the <br />
                        product is specifically helping them how they spend <br />
                        and save for future responsibilities
                    </p>

                    {/* Text - Mobile */}
                    <p className="block lg:hidden text-gray-400 text-base leading-relaxed">
                        Every month, we shine spotlight on <br />
                        one saver, asking them questions <br />
                        about their saving culture and how the <br />
                        product is specifically helping them <br />
                        how they spend and save for future <br />
                        responsibilities
                    </p>

                    {/* Meet Link */}
                    <div className="flex items-center gap-3 mt-2">
                        <img
                            src={backWhite}
                            alt=""
                            className="w-5 h-5 object-contain"
                        />
                        <p className="text-white text-sm font-semibold cursor-pointer hover:underline transition-all duration-200">
                            Meet Tohbad →
                        </p>
                    </div>

                </div>

                {/* Right - Image */}
                <div className="flex-1 flex justify-center lg:justify-end">
                    <img
                        src={computerImg}
                        alt=""
                        className="w-full max-w-md object-contain"
                    />
                </div>

            </div>
        </div>
    );
}

export default FifthSection;