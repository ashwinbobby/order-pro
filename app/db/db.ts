"use server";
import { neon } from "@neondatabase/serverless";
function getSql(){
    const sql = neon(process.env.DB_URL!);
    return sql;//returns a function, using which we can execute SQL commands
}
export type Restaurant = {
    restaurant_id: number;
    name: string;
    location: string | null;
    contact: string |null;
};
export type MenuItem={
    item_id: number;
    restaurant_id: number;
    name: string;
    description: string;
    price: number;
};
export async function getRestaurants(){
    const sql = getSql();
    const results = await sql`select restaurant_id, name, location from restaurants`;
    return results as Restaurant[];
}
export async function getRestaurantById(restaurantId: number){
    const sql = getSql();
    const results = await sql`select restaurant_id, name, location, contact
    from restaurants where restaurant_id = ${restaurantId}`;
    return results[0] as Restaurant;
}
export async function getMenuItems(restaurantId: number){
    const sql = getSql();
    const results = await sql`
    select item_id, restaurant_id, name, description, price
    from menu_items
    where restaurant_id = ${restaurantId}
    order by name`;
    return results as MenuItem[];
}
