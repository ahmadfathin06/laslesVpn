import burgericon from "../../assets/burgerIcon.png"
import logo from "../../assets/logo.png"

function Navbar() {
    return (
        <div className="flex items-center justify-between px-16 py-6 w-full">
            
            {/* Logo & Brand */}
            <div className="flex items-center gap-3">
                <img src={logo} alt="logo" className="w-8 h-8" />
                <span className="text-xl font-bold text-gray-900">
                    Lasles<span className="text-red-500">VPN</span>
                </span>
            </div>

            {/* Burger Icon - mobile only */}
            <div className="block lg:hidden">
                <img src={burgericon} alt="menu" className="w-6 h-6 cursor-pointer" />
            </div>

            {/* Main Routes - hidden on mobile */}
            <div className="hidden lg:flex items-center gap-8">
                <a href="" className="text-gray-500 hover:text-gray-900 transition-colors duration-200 text-sm font-medium">About</a>
                <a href="" className="text-gray-500 hover:text-gray-900 transition-colors duration-200 text-sm font-medium">Features</a>
                <a href="" className="text-gray-500 hover:text-gray-900 transition-colors duration-200 text-sm font-medium">Pricing</a>
                <a href="" className="text-gray-500 hover:text-gray-900 transition-colors duration-200 text-sm font-medium">Testimonials</a>
                <a href="" className="text-gray-500 hover:text-gray-900 transition-colors duration-200 text-sm font-medium">Help</a>
            </div>

            {/* Sign In / Sign Up - hidden on mobile */}
            <div className="hidden lg:flex items-center gap-4">
                <button className="px-6 py-2 text-sm font-semibold text-gray-700 hover:text-red-500 transition-colors duration-200">
                    Sign In
                </button>
                <button className="px-6 py-2 text-sm font-semibold text-white bg-red-500 rounded-full hover:bg-red-600 transition-colors duration-200 shadow-md">
                    Sign Up
                </button>
            </div>

        </div>
    );
}

export default Navbar;