import facebookLogo from "../../assets/fb.png";
import twitterLogo from "../../assets/tw.png";
import instagramLogo from "../../assets/Instagram.png";
import logo from "../../assets/logo.png";


function EighthSection() {
    return (
        <footer className="bg-gray-50 border-t border-gray-100 px-16 py-16">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12">

                {/* Col 1 - Brand & Sosmed (Desktop) */}
                <div className="hidden lg:flex flex-col gap-5">

                    {/* Logo & Brand */}
                    <div className="flex items-center gap-2">
                        <img src={logo} alt="logo" className="w-8 h-8 object-contain" />
                        <h5 className="text-lg font-bold text-gray-900">
                            Lasles<span className="text-red-500">VPN</span>
                        </h5>
                    </div>

                    {/* Description */}
                    <p className="text-gray-500 text-sm leading-relaxed">
                        <span className="font-semibold text-gray-700">LaslesVPN</span> is a private virtual network that <br />
                        has unique features and has high security.
                    </p>

                    {/* Social Media */}
                    <div className="flex items-center gap-4">
                        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:border-red-400 hover:shadow-sm transition-all duration-200 cursor-pointer">
                            <img src={facebookLogo} alt="Facebook" className="w-4 h-4 object-contain" />
                        </div>
                        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:border-red-400 hover:shadow-sm transition-all duration-200 cursor-pointer">
                            <img src={twitterLogo} alt="Twitter" className="w-4 h-4 object-contain" />
                        </div>
                        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:border-red-400 hover:shadow-sm transition-all duration-200 cursor-pointer">
                            <img src={instagramLogo} alt="Instagram" className="w-4 h-4 object-contain" />
                        </div>
                    </div>

                    {/* Copyright */}
                    <p className="text-gray-400 text-xs mt-auto">
                        &copy; 2020 LaslesVPN
                    </p>
                </div>

                {/* Col 2 - Product */}
                <div className="flex flex-col gap-4">
                    <p className="text-gray-900 font-bold text-base">Product</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">Download</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">Pricing</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">Locations</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">Server</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">Countries</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">Blog</p>
                </div>

                {/* Col 3 - Engage */}
                <div className="flex flex-col gap-4">
                    <p className="text-gray-900 font-bold text-base">Engage</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">LaslesVPN ?</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">FAQ</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">Tutorials</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">About Us</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">Privacy Policy</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">Terms of Service</p>
                </div>

                {/* Col 4 - Earn Money */}
                <div className="flex flex-col gap-4">
                    <p className="text-gray-900 font-bold text-base">Earn Money</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">Affiliate</p>
                    <p className="text-gray-500 text-sm hover:text-red-500 cursor-pointer transition-colors duration-200">Become Partner</p>
                </div>

                {/* Mobile - Brand & Sosmed */}
                <div className="flex lg:hidden flex-col gap-5 col-span-1">

                    {/* Logo & Brand */}
                    <div className="flex items-center gap-2">
                        <img src="assets/logo.png" alt="logo" className="w-8 h-8 object-contain" />
                        <h5 className="text-lg font-bold text-gray-900">
                            Lasles<span className="text-red-500">VPN</span>
                        </h5>
                    </div>

                    {/* Description */}
                    <p className="text-gray-500 text-sm leading-relaxed">
                        <span className="font-semibold text-gray-700">LaslesVPN</span> is a private virtual network that <br />
                        has unique features and has high security.
                    </p>

                    {/* Social Media */}
                    <div className="flex items-center gap-4">
                        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:border-red-400 transition-all duration-200 cursor-pointer">
                            <img src="assets/fb.png" alt="Facebook" className="w-4 h-4 object-contain" />
                        </div>
                        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:border-red-400 transition-all duration-200 cursor-pointer">
                            <img src="assets/tw.png" alt="Twitter" className="w-4 h-4 object-contain" />
                        </div>
                        <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:border-red-400 transition-all duration-200 cursor-pointer">
                            <img src="assets/Instagram.png" alt="Instagram" className="w-4 h-4 object-contain" />
                        </div>
                    </div>

                    {/* Copyright */}
                    <p className="text-gray-400 text-xs">
                        &copy; 2020 LaslesVPN
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default EighthSection;