import {
    FiGrid,
    FiMapPin,
    FiTruck,
    FiSettings,
    FiLogOut,
} from "react-icons/fi";

const Sidebar = () => {
    const generalMenu = [
        {
            name: "Dashboard",
            icon: <FiGrid size={20} />,
            active: true,
        },
        {
            name: "Tracking",
            icon: <FiMapPin size={20} />,
        },
        {
            name: "Shipments",
            icon: <FiTruck size={20} />,
        },
    ];

    const otherMenu = [
        {
            name: "Settings",
            icon: <FiSettings size={20} />,
        },
        {
            name: "Log out",
            icon: <FiLogOut size={20} />,
        },
    ];

    return (
        <aside className="w-64 h-screen bg-white border-r flex flex-col justify-between p-6">
            {/* Logo */}
            <div>
                <h1 className="text-2xl font-bold text-violet-600 mb-10">
                    Ship<span className="text-gray-900">Hub</span>
                </h1>

                {/* General */}
                <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase mb-4">
                        General
                    </p>

                    <div className="space-y-2">
                        {generalMenu.map((item) => (
                            <button
                                key={item.name}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${item.active
                                        ? "bg-violet-100 text-violet-600 font-semibold"
                                        : "text-gray-500 hover:bg-gray-100"
                                    }`}
                            >
                                {item.icon}
                                <span>{item.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Others */}
            <div>
                <p className="text-xs font-semibold text-gray-400 uppercase mb-4">
                    Others
                </p>

                <div className="space-y-2">
                    {otherMenu.map((item) => (
                        <button
                            key={item.name}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-100 transition"
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </button>
                    ))}
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;