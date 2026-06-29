import { FiBell, FiChevronDown } from "react-icons/fi";

const Header = () => {
    return (
        <header className="bg-white rounded-2xl px-8 py-5 flex items-center justify-between shadow-sm">
            {/* Left */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            </div>

            {/* Right */}
            <div className="flex items-center gap-8">
                {/* Notification */}
                <button className="relative p-2 hover:bg-gray-100 rounded-full transition">
                    <FiBell className="text-2xl text-gray-700" />

                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                {/* Profile */}
                <button className="flex items-center gap-3 hover:bg-gray-100 px-3 py-2 rounded-xl transition">
                    <img
                        src="https://i.pravatar.cc/100"
                        alt="Profile"
                        className="w-11 h-11 rounded-full object-cover"
                    />

                    <div className="text-left">
                        <h3 className="font-semibold text-gray-900">Dea Putri</h3>
                        <p className="text-sm text-gray-500">Manager</p>
                    </div>

                    <FiChevronDown className="text-gray-500" />
                </button>
            </div>
        </header>
    );
};

export default Header;