import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/axios';
import { AuthContext } from '../context/AuthContext';
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaBookOpen,
    FaMoneyBillWave
} from 'react-icons/fa';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [course, setCourse] = useState(null);
    const [enrollmentStatus, setEnrollmentStatus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [enrollLoading, setEnrollLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const { data } = await api.get(`/courses/${id}`);
                setCourse(data);

                if (user && user.role !== 'admin') {
                    try {
                        const { data: enrolls } = await api.get('/enroll/my');

                        const existingEnroll = enrolls.find(
                            (enroll) =>
                                enroll.courseId?._id === data._id &&
                                enroll.status !== 'cancelled'
                        );

                        if (existingEnroll) {
                            setEnrollmentStatus(existingEnroll.status);
                        }
                    } catch (enrollError) {
                        console.error(
                            'Error checking enrollment status',
                            enrollError
                        );
                    }
                }
            } catch (err) {
                setError('Failed to load course details.');
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [id, user]);

    const handleEnroll = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        if (user.role === 'admin') {
            setError('Administrators cannot enroll in courses.');
            return;
        }

        if (
            enrollmentStatus === 'pending' ||
            enrollmentStatus === 'confirmed'
        ) {
            return;
        }

        setEnrollLoading(true);
        setError('');
        setSuccessMsg('');

        try {
            await api.post('/enroll', {
                courseId: course._id
            });

            setEnrollmentStatus('pending');

            setSuccessMsg(
                'Enrollment request submitted successfully. It is awaiting admin confirmation.'
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to enroll in this course.'
            );
        } finally {
            setEnrollLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center py-12 sm:py-20 text-lg sm:text-xl font-semibold px-4">
                Loading course...
            </div>
        );
    }

    if (!course) {
        return (
            <div className="text-center py-12 sm:py-20 text-lg sm:text-xl text-red-500 px-4">
                {error || 'Course not found'}
            </div>
        );
    }

    const isEnrollmentLocked =
        enrollmentStatus === 'pending' ||
        enrollmentStatus === 'confirmed';

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden mt-5 sm:mt-8 w-full">
            {course.image ? (
                <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-56 sm:h-72 md:h-80 object-cover"
                />
            ) : (
                <div className="w-full h-48 sm:h-56 md:h-64 bg-gray-900 flex items-center justify-center text-white/50 text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-widest px-4 text-center">
                    {course.category || 'Course'}
                </div>
            )}

            <div className="p-5 sm:p-8 md:p-12">
                <div className="flex flex-col md:flex-row justify-between items-start mb-6 sm:mb-8 gap-5 sm:gap-6">
                    <div className="flex-1 min-w-0 w-full">
                        <div className="inline-block bg-gray-200 text-gray-800 text-[11px] sm:text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-3">
                            {course.category}
                        </div>

                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 break-words">
                            {course.title}
                        </h1>

                        <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
                            {course.description}
                        </p>
                    </div>

                    <div className="bg-gray-50 p-5 sm:p-6 rounded-xl border border-gray-100 min-w-0 w-full md:w-auto md:min-w-[300px] shrink-0 shadow-sm">
                        <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-5 sm:mb-6">
                            Enroll Details
                        </h3>

                        <div className="space-y-4 mb-7 sm:mb-8">
                            <div className="flex items-center gap-3 sm:gap-4 text-gray-600">
                                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-900 shrink-0">
                                    <FaMoneyBillWave />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs sm:text-sm font-semibold text-gray-400 uppercase">
                                        Course Fee
                                    </p>

                                    <p className="font-bold text-gray-800 text-base sm:text-lg">
                                        {course.courseFee === 0 ? (
                                            <span className="text-green-500">
                                                Free
                                            </span>
                                        ) : (
                                            `₹${course.courseFee}`
                                        )}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 sm:gap-4 text-gray-600">
                                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-900 shrink-0">
                                    <FaCalendarAlt />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs sm:text-sm font-semibold text-gray-400 uppercase">
                                        Course Date
                                    </p>

                                    <p className="font-bold text-gray-800 text-sm sm:text-base break-words">
                                        {new Date(course.date).toLocaleDateString(
                                            undefined,
                                            {
                                                weekday: 'long',
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            }
                                        )}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 sm:gap-4 text-gray-600">
                                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-900 shrink-0">
                                    <FaMapMarkerAlt />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs sm:text-sm font-semibold text-gray-400 uppercase">
                                        Location
                                    </p>

                                    <p className="font-bold text-gray-800 text-sm sm:text-base break-words">
                                        {course.location}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 sm:gap-4 text-gray-600">
                                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-900 shrink-0">
                                    <FaBookOpen />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs sm:text-sm font-semibold text-gray-400 uppercase">
                                        Category
                                    </p>

                                    <p className="font-bold text-gray-800 text-sm sm:text-base break-words">
                                        {course.category}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleEnroll}
                            disabled={
                                enrollLoading ||
                                Boolean(successMsg) ||
                                isEnrollmentLocked ||
                                user?.role === 'admin'
                            }
                            className={`w-full py-3.5 sm:py-4 px-5 sm:px-6 rounded-xl font-bold text-base sm:text-lg transition shadow-lg ${
                                enrollLoading ||
                                successMsg ||
                                isEnrollmentLocked ||
                                user?.role === 'admin'
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : 'bg-gray-900 hover:bg-black text-white hover:shadow-xl hover:-translate-y-1'
                            }`}
                        >
                            {enrollLoading
                                ? 'Processing...'
                                : successMsg
                                    ? 'Request Pending'
                                    : enrollmentStatus === 'confirmed'
                                        ? 'Already Enrolled'
                                        : enrollmentStatus === 'pending'
                                            ? 'Request Pending'
                                            : user?.role === 'admin'
                                                ? 'Admin Account'
                                                : 'Enroll Now'}
                        </button>

                        {error && (
                            <p className="text-red-500 mt-4 text-center text-sm sm:text-base font-medium bg-red-50 p-3 rounded break-words">
                                {error}
                            </p>
                        )}

                        {successMsg && (
                            <p className="text-green-600 mt-4 text-center text-sm sm:text-base font-medium bg-green-50 p-3 rounded break-words">
                                {successMsg}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;