import { getRestaurantById, getMenuItems } from "@/app/db/db";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function RestaurantMenu({ 
    params 
}: { 
    params: { restaurant_id: number } 
}) {
    const restaurantId = params.restaurant_id;
    
    if (isNaN(restaurantId)) {
        notFound();
    }

    const restaurant = await getRestaurantById(restaurantId);
    const menuItems = await getMenuItems(restaurantId);

    if (!restaurant) {
        notFound();
    }

    return (
        <div className="flex flex-col items-center p-6 m-6">
            <Link href="../homepage" className="self-start mb-4 text-black-600 hover:text-amber-500">
                <strong>← Back</strong>
            </Link>
            
            <div className="w-full max-w-3xl">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold">{restaurant.name}</h1>
                    <p className="text-gray-600">{restaurant.location}</p>
                    {restaurant.contact && (
                        <p className="text-gray-600">{restaurant.contact}</p>
                    )}
                </div>

                <div className="space-y-3">
                    {menuItems.map((item) => (
                        <div 
                            key={item.item_id}
                            className="p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                        >
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <h3 className="font-medium text-lg">{item.name}</h3>
                                    <p className="text-sm text-gray-600 mt-1">
                                        {item.description}
                                    </p>
                                </div>
                                <span className="font-semibold text-amber-500 ml-4 text-lg">
                                    ${item.price}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}