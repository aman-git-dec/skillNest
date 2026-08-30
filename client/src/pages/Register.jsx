import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);

        try {
            await register(name, email, password);

            navigate('/login', {
                state: {
                    message: 'Account created successfully. Please sign in.'
                }
            });
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-8 sm:mt-16 bg-white p-5 sm:p-8 rounded-xl shadow-lg border border-gray-100 w-full">
            <div className="text-center mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">
                    Create an Account
                </h2>

                <p className="text-sm sm:text-base text-gray-500">
                    Join SkillNest today
                </p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-5 sm:mb-6 text-sm sm:text-base text-center shadow-inner border border-red-100 break-words">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name
                    </label>

                    <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-gray-700 transition shadow-sm"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address
                    </label>

                    <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-gray-700 transition shadow-sm"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Password
                    </label>

                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            minLength="6"
                            className="w-full px-4 py-3 pr-16 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-gray-700 transition shadow-sm"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs sm:text-sm font-semibold text-gray-600 hover:text-gray-900"
                        >
                            {showPassword ? 'Hide' : 'Show'}
                        </button>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Confirm Password
                    </label>

                    <div className="relative">
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            required
                            minLength="6"
                            className="w-full px-4 py-3 pr-16 rounded-lg border border-gray-300 text-sm sm:text-base focus:ring-2 focus:ring-gray-700 transition shadow-sm"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowConfirmPassword(!showConfirmPassword)
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs sm:text-sm font-semibold text-gray-600 hover:text-gray-900"
                        >
                            {showConfirmPassword ? 'Hide' : 'Show'}
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gray-900 text-white font-bold text-sm sm:text-base py-3 rounded-lg hover:bg-black focus:ring-4 focus:ring-gray-200 transition shadow-md mt-4 disabled:opacity-60"
                >
                    {loading ? 'Creating Account...' : 'Sign Up'}
                </button>
            </form>

            <p className="text-center mt-5 sm:mt-6 text-sm sm:text-base text-gray-600">
                Already have an account?{' '}
                <Link
                    to="/login"
                    className="text-gray-900 font-bold hover:underline"
                >
                    Sign in
                </Link>
            </p>
        </div>
    );
};

export default Register;