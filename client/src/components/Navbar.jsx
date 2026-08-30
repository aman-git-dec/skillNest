import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaGraduationCap } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-gray-900 shadow-lg">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="flex flex-col sm:flex-row justify-between items-center py-3 sm:py-4 gap-3 sm:gap-4">

                    {/* Logo */}
                    <Link
                        to="/"
                        className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2"
                    >
                        <FaGraduationCap className="text-lg sm:text-xl" />
                        SkillNest
                    </Link>

                    {/* Navigation */}
                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 md:gap-6">

                        <Link
                            to="/"
                            className="text-sm sm:text-base text-gray-200 hover:text-white transition"
                        >
                            Home
                        </Link>

                        <Link
                            to="/about"
                            className="text-sm sm:text-base text-gray-200 hover:text-white transition"
                        >
                            About
                        </Link>

                        <Link
                            to="/"
                            className="text-sm sm:text-base text-gray-200 hover:text-white transition"
                        >
                            Courses
                        </Link>

                        <Link
                            to="/contact"
                            className="text-sm sm:text-base text-gray-200 hover:text-white transition"
                        >
                            Contact
                        </Link>

                        {user ? (
                            <>
                                <Link
                                    to={
                                        user.role === 'admin'
                                            ? '/admin'
                                            : '/dashboard'
                                    }
                                    className="text-sm sm:text-base text-gray-200 hover:text-white transition"
                                >
                                    Dashboard
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="bg-gray-700 hover:bg-black text-white text-sm sm:text-base font-medium px-3 sm:px-4 py-2 rounded-md transition"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-sm sm:text-base text-gray-200 hover:text-white transition"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="bg-white text-gray-900 hover:bg-gray-100 text-sm sm:text-base font-semibold px-3 sm:px-4 py-2 rounded-md transition"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;