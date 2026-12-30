
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Account() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F8F5EF]">
                <div className="text-center">
                    <h2 className="text-2xl font-semibold text-[#35251D]">
                        Please Login
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Login to access your account.
                    </p>
                    <button
                        onClick={() => navigate("/login")}
                        className="mt-5 px-6 py-3 bg-[#9B713F] text-white rounded-md"
                    >
                        Login Now
                    </button>
                </div>
            </div>
        );
    }

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const menuItems = [
        { name: "My Profile", icon: "👤" },
        { name: "My Orders", icon: "📦" },
        { name: "My Wishlist", icon: "♡" },
        { name: "My Cart", icon: "🛍" },
    ];

    return (
        <div className="min-h-screen bg-[#F8F5EF] py-12 px-4 sm:px-6">

            <div className="max-w-6xl mx-auto">

                {/* PAGE HEADER */}
                <div className="mb-10">
                    <p className="text-sm tracking-[3px] text-[#9B713F] uppercase">
                        Welcome Back
                    </p>

                    <h1 className="text-3xl md:text-4xl font-serif text-[#35251D] mt-2">
                        My Account
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage your profile and shopping preferences.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

                    {/* SIDEBAR */}
                    <div className="bg-white rounded-xl shadow-sm p-6 h-fit">

                        <div className="text-center pb-6 border-b">
                            <div className="w-20 h-20 rounded-full bg-[#EFE4D3] flex items-center justify-center mx-auto text-3xl text-[#8B6337]">
                                {user.name?.charAt(0).toUpperCase() || "U"}
                            </div>

                            <h2 className="text-xl font-semibold text-[#35251D] mt-4">
                                {user.name}
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                {user.email}
                            </p>
                        </div>

                        <div className="mt-5 space-y-2">
                            {menuItems.map((item) => (
                                <button
                                    key={item.name}
                                    onClick={() => {
                                        if (item.name === "My Cart") navigate("/cart");
                                        if (item.name === "My Wishlist") navigate("/wishlist");
                                        if (item.name === "My Orders") navigate("/orders");
                                    }}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-gray-700 hover:bg-[#F8F5EF] hover:text-[#9B713F] transition"
                                >
                                    <span>{item.icon}</span>
                                    {item.name}
                                </button>
                            ))}

                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-red-600 hover:bg-red-50 transition"
                            >
                                <span>↪</span>
                                Logout
                            </button>
                        </div>
                    </div>

                    {/* MAIN CONTENT */}
                    <div className="md:col-span-2 space-y-7">

                        {/* PROFILE CARD */}
                        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">

                            <div className="flex items-center justify-between border-b pb-5">
                                <div>
                                    <h2 className="text-xl font-semibold text-[#35251D]">
                                        Personal Information
                                    </h2>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Your account details
                                    </p>
                                </div>

                                <span className="text-xs uppercase tracking-wider bg-[#F1E7D8] text-[#8B6337] px-3 py-2 rounded-full">
                                    {user.role || "Customer"}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-7">

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Full Name
                                    </p>
                                    <p className="font-medium text-[#35251D] mt-2">
                                        {user.name || "Not available"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Email Address
                                    </p>
                                    <p className="font-medium text-[#35251D] mt-2 break-all">
                                        {user.email || "Not available"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Phone Number
                                    </p>
                                    <p className="font-medium text-[#35251D] mt-2">
                                        {user.phone || "Not added"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Account Type
                                    </p>
                                    <p className="font-medium text-[#35251D] mt-2 capitalize">
                                        {user.role || "Customer"}
                                    </p>
                                </div>

                            </div>
                        </div>

                        {/* ACCOUNT WELCOME CARD */}
                        <div className="bg-[#35251D] rounded-xl p-7 md:p-9 text-white">

                            <p className="text-[#D6B88D] text-sm tracking-[3px] uppercase">
                                Discover Your Signature Scent
                            </p>

                            <h2 className="text-2xl md:text-3xl font-serif mt-3">
                                A Fragrance That Defines You.
                            </h2>

                            <p className="text-gray-300 text-sm mt-3 leading-6">
                                Explore our exclusive collection of luxury
                                perfumes and discover fragrances that express
                                your personality.
                            </p>

                            <button
                                onClick={() => navigate("/")}
                                className="mt-6 bg-[#C49A61] hover:bg-[#D3AC78] text-white px-6 py-3 rounded-md transition"
                            >
                                Explore Collection
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Account;
