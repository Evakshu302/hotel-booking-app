import React from 'react'
import { Link } from "react-router-dom";
const HotelCard =

    ({ hotel }) => {
        return (
            <div className='bg-white rounded-xl  shadow-lg  overflow-hidden  hover:shadow-2xl  transition duration-300'>
                <img
                    src={hotel.thumbnail}
                    alt={hotel.name}
                    className="w-full h-56 object-cover" />
                <div className="p-5">

                    <h2 className="text-2xl font-bold text-gray-800">
                        {hotel.name}
                    </h2>

                    <p className="text-yellow-500 mt-2">
                        {hotel.rating}
                    </p>

                    <p className="text-2xl font-bold text-green-600 mt-3">
                        ₹ {hotel.price}
                    </p>
                    <Link to={`/hotel/${hotel.id}`}>
                        <button className="w-full mt-5 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                            View Details
                        </button></Link>
                </div>
            </div>
        )
    }

export default HotelCard;