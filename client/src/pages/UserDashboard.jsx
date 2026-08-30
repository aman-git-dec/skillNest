import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { Link, useNavigate } from 'react-router-dom';
import { FaGraduationCap, FaTimesCircle } from 'react-icons/fa';

const UserDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [enrolls, setEnrolls] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        if (user.role === 'admin') {
            navigate('/admin');
            return;
        }

        fetchEnrolls();
    }, [user, navigate]);

    const fetchEnrolls = async () => {
        try {
            const { data } = await api.get('/enroll/my');
            setEnrolls(data);
        } catch (error) {
            console.error('Error fetching enrolls', error);
        } finally {
            setLoading(false);
        }
    };

    const cancelEnroll = async (id) => {
        if (
            window.confirm(
                'Are you sure you want to cancel this enrollment request?'
            )
        ) {
            try {
                await api.delete(`/enroll/${id}`);
                fetchEnrolls();
            } catch (error) {
                alert(
                    error.response?.data?.message ||
                    'Error cancelling enrollment'
                );
            }
        }
    };

    if (loading) {
        return (
            <div className="text-center py-12 sm:py-20 text-lg sm:text-xl font-semibold px-4">
                Loading dashboard...
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto w-full">
            <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-8 mb-6 sm:mb-8 border border-gray-100 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 text-gray-900 rounded-full flex items-center justify-center text-2xl sm:text-3xl font-bold uppercase tracking-widest shrink-0">
                    {user?.name?.charAt(0)}
                </div>

                <div className="flex flex-col items-center sm:items-start min-w-0">
                    <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 mb-2 break-words">
                        Welcome, {user?.name}!
                    </h1>

                    <p className="text-sm sm:text-base text-gray-500 flex items-center justify-center sm:justify-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span>
                        Student Dashboard
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-between mb-5 sm:mb-6">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3">
                    <FaGraduationCap className="text-gray-700 shrink-0" />
                    My Enrolls
                </h2>
            </div>

            {enrolls.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm p-8 sm:p-12 text-center border border-gray-100">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FaGraduationCap className="text-gray-300 text-2xl sm:text-3xl" />
                    </div>

                    <p className="text-base sm:text-xl text-gray-500 mb-5 sm:mb-6 mt-4 font-medium">
                        You haven't enrolled in any courses yet.
                    </p>

                    <Link
                        to="/"
                        className="inline-block bg-gray-900 hover:bg-black text-white font-bold text-sm sm:text-base py-3 px-6 sm:px-8 rounded-lg transition shadow-md"
                    >
                        Browse Courses
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {enrolls.map((enroll) => (
                        <div
                            key={enroll._id}
                            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col"
                        >
                            <div className="p-5 sm:p-6 border-b border-gray-50 flex-grow">
                                {enroll.courseId ? (
                                    <>
                                        <div className="flex justify-between items-start mb-4 gap-3">
                                            <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-tight break-words min-w-0">
                                                {enroll.courseId.title}
                                            </h3>

                                            <div className="flex flex-col gap-1 items-end shrink-0">
                                                <span
                                                    className={`px-2 py-1 text-[11px] sm:text-xs font-black rounded uppercase tracking-wider ${
                                                        enroll.status === 'confirmed'
                                                            ? 'bg-green-100 text-green-700'
                                                            : enroll.status === 'cancelled'
                                                                ? 'bg-red-100 text-red-700'
                                                                : 'bg-yellow-100 text-yellow-700'
                                                    }`}
                                                >
                                                    {enroll.status}
                                                </span>

                                                {enroll.status !== 'cancelled' && (
                                                    <span
                                                        className={`px-2 py-1 text-[11px] sm:text-xs font-black rounded uppercase tracking-wider ${
                                                            enroll.paymentStatus === 'paid'
                                                                ? 'bg-blue-100 text-blue-700'
                                                                : 'bg-gray-100 text-gray-700'
                                                        }`}
                                                    >
                                                        {enroll.paymentStatus?.replace(
                                                            '_',
                                                            ' '
                                                        )}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="text-sm sm:text-base text-gray-500 mb-4 space-y-2">
                                            <p>
                                                <strong className="text-gray-700">
                                                    Category:
                                                </strong>{' '}
                                                {enroll.courseId.category}
                                            </p>

                                            <p>
                                                <strong className="text-gray-700">
                                                    Date:
                                                </strong>{' '}
                                                {new Date(
                                                    enroll.courseId.date
                                                ).toLocaleDateString()}
                                            </p>

                                            <p>
                                                <strong className="text-gray-700">
                                                    Course Fee:
                                                </strong>{' '}
                                                {enroll.amount === 0
                                                    ? 'Free'
                                                    : `₹${enroll.amount}`}
                                            </p>

                                            <p>
                                                <strong className="text-gray-700">
                                                    Enrolled:
                                                </strong>{' '}
                                                {new Date(
                                                    enroll.enrollAt
                                                ).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </>
                                ) : (
                                    <p className="text-red-500 italic text-sm sm:text-base">
                                        Course details unavailable (course
                                        might have been deleted)
                                    </p>
                                )}
                            </div>

                            <div className="p-4 bg-gray-50 flex justify-between items-center shrink-0 gap-3">
                                {enroll.courseId &&
                                enroll.status === 'pending' ? (
                                    <>
                                        <Link
                                            to={`/courses/${enroll.courseId._id}`}
                                            className="text-gray-900 font-semibold text-sm sm:text-base hover:underline"
                                        >
                                            View Course
                                        </Link>

                                        <button
                                            onClick={() =>
                                                cancelEnroll(enroll._id)
                                            }
                                            className="text-red-500 font-semibold text-sm sm:text-base hover:text-red-700 transition flex items-center gap-1"
                                        >
                                            <FaTimesCircle />
                                            Cancel
                                        </button>
                                    </>
                                ) : enroll.courseId &&
                                  enroll.status === 'confirmed' ? (
                                    <Link
                                        to={`/courses/${enroll.courseId._id}`}
                                        className="text-gray-900 font-semibold text-sm sm:text-base hover:underline"
                                    >
                                        View Course
                                    </Link>
                                ) : (
                                    <div className="w-full text-center text-sm sm:text-base text-gray-500 italic">
                                        Enrollment Cancelled
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserDashboard;