import React from 'react'

const Navbar = ({search,setSearch}) => {
    return (
        <nav className="bg-blue-600 text-white p-4 shadow-md">
            <div className="max-w-7xl flex gap-80">
                <h1 className="text-2xl font-bold">
                    Hotel Booking
                </h1>
                <input
                    type="text"
                    placeholder="Search Hotels..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-5 rounded-2xl bg-white px-4 py-2 w-80 text-black"
                />
            </div>
        </nav>
    )
}

export default Navbar