import HotelCard from "../components/HotelCard";
import React, { useEffect, useState } from "react";
import api from '../services/Api';
import Navbar from "../components/Navbar";

const Home = () => {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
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
    return (
        <>
            <Navbar />
            <div className='min-h-screen bg-gray-200 p-8'>
                <p className='text-2xl font-bold'>
                    Total Hotels:{hotels.length}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hotels.slice(0, 20).map((hotel) => (
                        <HotelCard
                            key={hotel.id}
                            hotel={hotel}
                        />
                    ))}
                </div>

            </div>
            <div className='min-h-screen flex items-center justify-center gap-10 bg-gray-100'>
                <h1 className=' text-5xl font-bold text-blue-600'>
                    Home
                </h1>
                <p className='text-2xl font-bold'>
                    Total Hotels:{hotels.length}
                </p>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {hotels.map((hotel) => (
                        <HotelCard
                            key={hotel.id}
                            hotel={hotel}
                        />
                    ))}
                </div>
            </div>
        </>


    )
}

export default Home