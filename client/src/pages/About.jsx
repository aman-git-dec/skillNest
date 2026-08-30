import React from 'react';
import { FaBookOpen, FaGraduationCap, FaCertificate } from 'react-icons/fa';

const About = () => {
    return (
        <div className="max-w-6xl mx-auto">
            <section className="bg-black text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-16 text-center shadow-xl">
                <div className="flex justify-center mb-5">
                    <FaGraduationCap className="text-4xl sm:text-5xl" />
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                    About SkillNest
                </h1>

                <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                    SkillNest is a learning platform designed to help students
                    discover useful courses, develop practical skills, and grow
                    their knowledge.
                </p>
            </section>

            <section className="py-10 sm:py-14">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
                        Learn. Improve. Grow.
                    </h2>

                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        Our goal is to make learning accessible and practical.
                        SkillNest provides courses across different categories
                        so students can find learning opportunities that match
                        their interests and career goals.
                    </p>
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 pb-10 sm:pb-14">
                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                    <div className="w-14 h-14 mx-auto bg-gray-900 text-white rounded-2xl flex items-center justify-center text-xl sm:text-2xl mb-5">
                        <FaBookOpen />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                        Practical Courses
                    </h3>

                    <p className="text-sm text-gray-500 leading-relaxed">
                        Learn useful skills through courses focused on practical
                        knowledge and real-world applications.
                    </p>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                    <div className="w-14 h-14 mx-auto bg-gray-900 text-white rounded-2xl flex items-center justify-center text-xl sm:text-2xl mb-5">
                        <FaGraduationCap />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                        Flexible Learning
                    </h3>

                    <p className="text-sm text-gray-500 leading-relaxed">
                        Explore different course categories and choose learning
                        opportunities that fit your goals.
                    </p>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                    <div className="w-14 h-14 mx-auto bg-gray-900 text-white rounded-2xl flex items-center justify-center text-xl sm:text-2xl mb-5">
                        <FaCertificate />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                        Build Your Future
                    </h3>

                    <p className="text-sm text-gray-500 leading-relaxed">
                        Develop your knowledge and skills to support your
                        personal and professional growth.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default About;