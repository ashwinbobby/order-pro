import Restaurants from "@/components/restaurants";

export default function Homepage(){
    return(
        <div className="flex flex-col justify-center items-center p-6 m-6">
            <h1 className="text-2xl">Welcome, choose a restaurant</h1>
            <Restaurants />
        </div>
    )
}