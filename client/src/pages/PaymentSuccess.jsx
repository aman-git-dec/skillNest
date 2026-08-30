import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

const PaymentSuccess = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
            <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-2xl max-w-md w-full text-center border-t-8 border-green-500 transform transition-all hover:-translate-y-1">
                <FaCheckCircle className="text-green-500 text-5xl sm:text-7xl mx-auto mb-5 sm:mb-6 drop-shadow-sm" />

                <h1 className="text-2xl sm:text-4xl font-black text-gray-900 mb-4">
                    Enrollment Confirmed!
                </h1>

                <p className="text-gray-500 mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed">
                    Your course enrollment has been confirmed. You can view
                    your enrolled courses from your dashboard.
                </p>

                <div className="space-y-3 sm:space-y-4">
                    <Link
                        to="/dashboard"
                        className="block w-full bg-green-500 hover:bg-green-600 text-white font-bold text-sm sm:text-base py-3.5 sm:py-4 px-6 rounded-xl transition shadow-lg hover:shadow-xl"
                    >
                        View My Enrolls
                    </Link>

                    <Link
                        to="/"
                        className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm sm:text-base py-3.5 sm:py-4 px-6 rounded-xl transition"
                    >
                        Explore More Courses
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;