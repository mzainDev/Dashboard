import { FiArrowUpRight, FiArrowDownRight } from "react-icons/fi";

const StatsCard = ({
    title,
    value,
    percentage,
    isIncrease = true,
    icon,
}) => {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
            {/* Header */}
            <div className="flex items-center justify-between">
                <p className="text-gray-500 text-sm">{title}</p>

                <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600">
                    {icon}
                </div>
            </div>

            {/* Value */}
            <h2 className="text-3xl font-bold text-gray-900 mt-5">
                {value}
            </h2>

            {/* Percentage */}
            <div
                className={`mt-4 inline-flex items-center gap-1 text-sm font-medium ${isIncrease ? "text-green-600" : "text-red-600"
                    }`}
            >
                {isIncrease ? <FiArrowUpRight /> : <FiArrowDownRight />}
                <span>{percentage}</span>
            </div>
        </div>
    );
};

export default StatsCard;