import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const registrationMessage = location.state?.message;

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError('');

        try {
            const data = await login(email, password);

            if (data.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err.message || err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto mt-8 sm:mt-12 md:mt-20 px-2 sm:px-0">
            <div className="bg-white p-5 sm:p-7 md:p-8 rounded-xl shadow-lg border border-gray-100">

                {/* Header */}
                <div className="text-center mb-6 sm:mb-8">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">
                        Welcome Back
                    </h2>

                    <p className="text-sm sm:text-base text-gray-500">
                        Sign in to your SkillNest account
                    </p>
                </div>

                {/* Registration Success */}
                {registrationMessage && (
                    <div className="bg-green-50 text-green-700 text-sm sm:text-base p-3 rounded-lg mb-5 sm:mb-6 text-center border border-green-100">
                        {registrationMessage}
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="bg-red-50 text-red-600 text-sm sm:text-base p-3 rounded-lg mb-5 sm:mb-6 text-center shadow-inner border border-red-100">
                        {error}
                    </div>
                )}

                {/* Login Form */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 sm:space-y-6"
                >
                    {/* Email */}
                    <div>
                        <label className="block text-sm sm:text-base font-semibold text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            required
                            autoComplete="email"
                            className="w-full px-4 py-3 text-sm sm:text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-700 focus:border-gray-700 outline-none transition shadow-sm"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm sm:text-base font-semibold text-gray-700 mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                autoComplete="current-password"
                                className="w-full px-4 py-3 pr-14 text-sm sm:text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-700 focus:border-gray-700 outline-none transition shadow-sm"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-gray-500 hover:text-gray-900 transition"
                                aria-label={
                                    showPassword
                                        ? 'Hide password'
                                        : 'Show password'
                                }
                            >
                                {showPassword ? (
                                    <FaEyeSlash className="text-xl sm:text-2xl" />
                                ) : (
                                    <FaEye className="text-xl sm:text-2xl" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gray-900 text-white text-sm sm:text-base font-bold py-3 sm:py-3.5 rounded-lg hover:bg-black focus:ring-4 focus:ring-gray-200 transition shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>

                {/* Register Link */}
                <p className="text-center mt-6 sm:mt-8 text-sm sm:text-base text-gray-600">
                    Don't have an account?{' '}
                    <Link
                        to="/register"
                        className="text-gray-900 font-bold hover:underline"
                    >
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;

