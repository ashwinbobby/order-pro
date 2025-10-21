import { getRestaurants } from "@/app/db/db";
import Link from 'next/link';

export default async function Restaurants() {
  const restaurants = await getRestaurants();
  return (
    <div className="w-full max-w-2xl mt-8">
      <ul className="flex flex-col gap-3"> 
        {restaurants.map((resto) => (
          <li key={resto.restaurant_id}>
            <Link href={`/restaurants/${resto.restaurant_id}`}>
            <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all cursor-pointer">
                <h2>{resto.name}, {resto.location}</h2>
            </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
