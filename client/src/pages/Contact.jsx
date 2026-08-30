import React from 'react';

const Contact = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-10 md:p-12">
                <div className="text-center mb-8 sm:mb-10">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
                        Contact Us
                    </h1>

                    <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto leading-relaxed">
                        Have a question about SkillNest or one of our courses?
                        We'd be happy to hear from you.
                    </p>
                </div>

                <form className="space-y-5">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-gray-700 outline-none transition"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-gray-700 outline-none transition"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Message
                        </label>

                        <textarea
                            rows="5"
                            placeholder="Write your message"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-gray-700 outline-none transition resize-none"
                        />
                    </div>

                    <button
                        type="button"
                        className="w-full bg-gray-900 hover:bg-black text-white font-bold text-sm sm:text-base py-3 rounded-lg transition shadow-md"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;