
const ShipmentTable = ({ shipments }) => {
    const getStatusStyle = (status) => {
        switch (status) {
            case "Delivered":
                return "bg-green-100 text-green-700";

            case "Pending":
                return "bg-yellow-100 text-yellow-700";

            case "In Transit":
                return "bg-blue-100 text-blue-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mt-10">
            <div className="px-6 py-5 border-b">
                <h2 className="text-xl font-semibold text-gray-800">
                    Shipment List
                </h2>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr className="text-left text-sm text-gray-500">
                            <th className="px-6 py-4">Shipment ID</th>
                            <th className="px-6 py-4">Company</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Weight</th>
                            <th className="px-6 py-4">Route</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {shipments.map((shipment) => (
                            <tr
                                key={shipment.id}
                                className="border-t hover:bg-gray-50 transition"
                            >
                                <td className="px-6 py-5 font-medium">
                                    {shipment.id}
                                </td>

                                <td className="px-6 py-5">
                                    {shipment.company}
                                </td>

                                <td className="px-6 py-5">
                                    {shipment.category}
                                </td>

                                <td className="px-6 py-5">
                                    {shipment.weight}
                                </td>

                                <td className="px-6 py-5">
                                    {shipment.route}
                                </td>

                                <td className="px-6 py-5">
                                    {shipment.date}
                                </td>

                                <td className="px-6 py-5">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                                            shipment.status
                                        )}`}
                                    >
                                        {shipment.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ShipmentTable;