import HotelCard from "../components/HotelCard";
import React, { useEffect, useState } from "react";
import api from '../services/Api';
import Navbar from "../components/Navbar";
const Home = () => {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("")
    useEffect(() => {
        const fetchHotels = async () => {
            try {
                const response = await api.get("/hotels/");
                console.log(response.data.data);
                setHotels(response.data.data);
                setLoading(false)
            } catch (error) {
                console.log(error);
                setLoading(false)

            }
        };

        fetchHotels();
    }, []);
    const filteredHotels = hotels.filter((hotel) =>
        hotel.name.toLowerCase().includes(search.toLowerCase())
    );
    return (
        <>

            <Navbar search={search} setSearch={setSearch} />

            <div className="min-h-screen bg-gray-100 p-8">

                <p className="text-2xl font-bold mb-6">
                    Total Hotels: {filteredHotels.length}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredHotels.slice(0, 20).map((hotel) => (
                        <HotelCard
                            key={hotel.id}
                            hotel={hotel}
                        />
                    ))}
                </div>

            </div>
        </>
    );
}

export default Home