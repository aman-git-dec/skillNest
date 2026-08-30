import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import {
    FaBookOpen,
    FaSearch,
    FaGraduationCap,
    FaChalkboardTeacher,
    FaCertificate
} from 'react-icons/fa';

const Home = () => {
    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchCourses();
        }, 400);

        return () => clearTimeout(timeoutId);
    }, [search]);

    const fetchCourses = async () => {
        try {
            setLoading(true);

            const query = search.trim()
                ? `?search=${encodeURIComponent(search.trim())}`
                : '';

            const { data } = await api.get(`/courses${query}`);

            setCourses(data);
        } catch (error) {
            console.error('Error fetching courses:', error);
            setCourses([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <div className="relative bg-black text-white rounded-2xl sm:rounded-3xl overflow-hidden mb-8 sm:mb-12 shadow-2xl">
                <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center"></div>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

                <div className="relative p-6 sm:p-10 md:p-20 text-center flex flex-col items-center z-10">
                    <span className="bg-white/20 text-white backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-5 sm:mb-6 border border-white/20">
                        Welcome to SkillNest
                    </span>

                    <h1 className="text-3xl sm:text-5xl md:text-7xl font-black mb-5 sm:mb-6 leading-tight tracking-tight drop-shadow-lg">
                        Learn New Skills.
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
                            Build Your Future.
                        </span>
                    </h1>

                    <p className="text-gray-300 text-base sm:text-lg md:text-xl mb-7 sm:mb-10 max-w-2xl mx-auto font-light leading-relaxed px-2">
                        Discover practical courses designed to help you learn,
                        improve your skills, and take the next step in your career.
                    </p>

                    <div className="w-full max-w-2xl mx-auto relative flex items-center shadow-2xl group">
                        <FaSearch className="absolute left-4 sm:left-6 text-gray-500 text-lg sm:text-xl group-focus-within:text-black transition-colors" />

                        <input
                            type="text"
                            placeholder="Search courses by title..."
                            className="w-full pl-12 sm:pl-16 pr-4 sm:pr-6 py-4 sm:py-5 rounded-full text-sm sm:text-lg text-black bg-white/95 backdrop-blur-sm border-2 border-transparent focus:border-gray-500 focus:outline-none transition-all placeholder-gray-400 font-medium"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 mb-10 sm:mb-16 px-2 sm:px-4">
                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-xl sm:text-2xl mb-5 sm:mb-6 shadow-md">
                        <FaBookOpen />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                        Practical Learning
                    </h3>

                    <p className="text-gray-500 text-sm leading-relaxed">
                        Explore courses focused on useful skills and practical
                        knowledge you can apply in real projects.
                    </p>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-xl sm:text-2xl mb-5 sm:mb-6 shadow-md">
                        <FaChalkboardTeacher />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                        Learn Your Way
                    </h3>

                    <p className="text-gray-500 text-sm leading-relaxed">
                        Discover courses across different categories and choose
                        learning opportunities that match your goals.
                    </p>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-xl sm:text-2xl mb-5 sm:mb-6 shadow-md">
                        <FaCertificate />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                        Grow Your Skills
                    </h3>

                    <p className="text-gray-500 text-sm leading-relaxed">
                        Enroll in courses that help you develop knowledge and
                        build skills for your personal and professional growth.
                    </p>
                </div>
            </div>

            {/* Course Listing */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6 sm:mb-8 px-2 border-b border-gray-200 pb-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                    Explore Courses
                </h2>

                <div className="text-gray-500 text-sm sm:text-base font-medium">
                    {courses.length} results found
                </div>
            </div>

            {loading ? (
                <div className="text-center py-12 sm:py-20 text-lg sm:text-xl font-semibold text-gray-600 px-4">
                    Loading courses...
                </div>
            ) : courses.length === 0 ? (
                <div className="text-center py-12 sm:py-20 text-lg sm:text-xl text-gray-500 px-4">
                    No courses found matching your search.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
                    {courses.map((course) => (
                        <div
                            key={course._id}
                            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition flex flex-col"
                        >
                            <div className="h-44 sm:h-48 bg-gray-200 overflow-hidden relative">
                                {course.image ? (
                                    <img
                                        src={course.image}
                                        alt={course.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-600 font-bold text-xl sm:text-2xl px-4 text-center">
                                        {course.category || 'Course'}
                                    </div>
                                )}

                                <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs sm:text-sm font-bold shadow-sm">
                                    {course.courseFee === 0 ? (
                                        <span className="text-green-600">
                                            FREE
                                        </span>
                                    ) : (
                                        <span className="text-gray-900">
                                            ₹{course.courseFee}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="p-5 sm:p-6 flex-grow flex flex-col">
                                <div className="text-[11px] sm:text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                    {course.category}
                                </div>

                                <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 leading-tight">
                                    {course.title}
                                </h2>

                                <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-3">
                                    {course.description}
                                </p>

                                <div className="mt-auto">
                                    <Link
                                        to={`/courses/${course._id}`}
                                        className="block w-full text-center bg-gray-900 hover:bg-black text-white font-semibold text-sm sm:text-base py-3 rounded-lg transition"
                                    >
                                        View Course
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Footer */}
            <footer className="mt-10 sm:mt-16 pt-10 sm:pt-16 pb-6 sm:pb-8 border-t border-gray-200 text-center">
                <div className="flex justify-center items-center gap-2 mb-4">
                    <FaGraduationCap className="text-gray-800 text-xl sm:text-2xl" />

                    <span className="text-lg sm:text-xl font-bold text-gray-900">
                        SkillNest
                    </span>
                </div>

                <p className="text-gray-500 text-sm mb-5 sm:mb-6 max-w-md mx-auto px-4">
                    A learning platform designed to help students discover
                    useful courses, develop practical skills, and grow their
                    knowledge.
                </p>

                <div className="text-[10px] sm:text-xs text-gray-400 font-medium uppercase tracking-wider px-4">
                    &copy; {new Date().getFullYear()} SkillNest. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Home;