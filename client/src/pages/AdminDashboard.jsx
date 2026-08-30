import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [courses, setCourses] = useState([]);
    const [enrolls, setEnrolls] = useState([]);
    const [loading, setLoading] = useState(true);

    const [showCourseForm, setShowCourseForm] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        category: '',
        image: '',
        courseFee: ''
    });

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/login');
            return;
        }

        fetchData();
    }, [user, navigate]);

    const fetchData = async () => {
        try {
            const [coursesRes, enrollsRes] = await Promise.all([
                api.get('/courses'),
                api.get('/enroll/my')
            ]);

            setCourses(coursesRes.data);
            setEnrolls(enrollsRes.data);
        } catch (error) {
            console.error('Error fetching admin data', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateCourse = async (e) => {
        e.preventDefault();

        try {
            await api.post('/courses', {
                ...formData,
                courseFee: Number(formData.courseFee)
            });

            setShowCourseForm(false);

            setFormData({
                title: '',
                description: '',
                date: '',
                location: '',
                category: '',
                image: '',
                courseFee: ''
            });

            fetchData();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Error creating course'
            );
        }
    };

    const handleDeleteCourse = async (id) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            try {
                await api.delete(`/courses/${id}`);
                fetchData();
            } catch (error) {
                alert(
                    error.response?.data?.message ||
                    'Error deleting course'
                );
            }
        }
    };

    const handleConfirmEnroll = async (id) => {
        try {
            await api.put(`/enroll/${id}/confirm`, {
                paymentStatus: 'paid'
            });

            fetchData();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Error confirming enroll'
            );
        }
    };

    const handleCancelEnroll = async (id) => {
        if (
            window.confirm(
                "Are you sure you want to cancel this user's enrollment?"
            )
        ) {
            try {
                await api.delete(`/enroll/${id}`);
                fetchData();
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
                Loading admin panel...
            </div>
        );
    }

    const totalRevenue = enrolls.reduce(
        (sum, enroll) =>
            enroll.paymentStatus === 'paid' &&
            enroll.status === 'confirmed'
                ? sum + enroll.amount
                : sum,
        0
    );

    const paidStudents = new Set(
        enrolls
            .filter(
                (enroll) =>
                    enroll.paymentStatus === 'paid' &&
                    enroll.status === 'confirmed'
            )
            .map((enroll) => enroll.userId?._id)
    ).size;

    const pendingEnrolls = enrolls.filter(
        (enroll) => enroll.status === 'pending'
    ).length;

    return (
        <div className="max-w-7xl mx-auto w-full">
            <div className="bg-black text-white rounded-2xl p-5 sm:p-8 mb-6 sm:mb-8 shadow-lg flex flex-col md:flex-row justify-between items-center gap-5 sm:gap-6 text-center md:text-left">
                <div className="min-w-0">
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold mb-2">
                        Admin Dashboard
                    </h1>

                    <p className="text-sm sm:text-base text-gray-300">
                        Manage courses and review enrollment requests.
                    </p>
                </div>

                <button
                    onClick={() =>
                        setShowCourseForm(!showCourseForm)
                    }
                    className="w-full md:w-auto bg-white text-black font-bold text-sm sm:text-base py-3 px-5 sm:px-6 rounded-lg hover:bg-gray-100 transition shadow-md"
                >
                    {showCourseForm
                        ? 'Cancel Creation'
                        : '+ Create New Course'}
                </button>
            </div>

            {/* Admin Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs sm:text-sm font-bold uppercase tracking-wider mb-1">
                            Total Revenue
                        </p>

                        <h3 className="text-2xl sm:text-3xl font-black text-green-600">
                            ₹{totalRevenue}
                        </h3>
                    </div>

                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 text-green-500 rounded-full flex items-center justify-center text-lg sm:text-xl font-bold shrink-0">
                        ₹
                    </div>
                </div>

                <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs sm:text-sm font-bold uppercase tracking-wider mb-1">
                            Paid Students
                        </p>

                        <h3 className="text-2xl sm:text-3xl font-black text-blue-600">
                            {paidStudents}
                        </h3>
                    </div>

                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center text-lg sm:text-xl font-bold shrink-0">
                        👤
                    </div>
                </div>

                <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs sm:text-sm font-bold uppercase tracking-wider mb-1">
                            Pending Enrolls
                        </p>

                        <h3 className="text-2xl sm:text-3xl font-black text-yellow-600">
                            {pendingEnrolls}
                        </h3>
                    </div>

                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center text-lg sm:text-xl font-bold shrink-0">
                        ⏳
                    </div>
                </div>
            </div>

            {/* Create Course */}
            {showCourseForm && (
                <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-gray-100 mb-6 sm:mb-8">
                    <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6 text-gray-800">
                        Create New Course
                    </h2>

                    <form
                        onSubmit={handleCreateCourse}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
                    >
                        <input
                            required
                            type="text"
                            placeholder="Course Title"
                            className="border px-4 py-3 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-gray-700 outline-none transition"
                            value={formData.title}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    title: e.target.value
                                })
                            }
                        />

                        <input
                            required
                            type="text"
                            placeholder="Category (e.g., Web Development)"
                            className="border px-4 py-3 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-gray-700 outline-none transition"
                            value={formData.category}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    category: e.target.value
                                })
                            }
                        />

                        <input
                            required
                            type="date"
                            className="border px-4 py-3 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-gray-700 outline-none transition"
                            value={formData.date}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    date: e.target.value
                                })
                            }
                        />

                        <input
                            required
                            type="text"
                            placeholder="Location"
                            className="border px-4 py-3 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-gray-700 outline-none transition"
                            value={formData.location}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    location: e.target.value
                                })
                            }
                        />

                        <input
                            required
                            type="number"
                            min="0"
                            placeholder="Course Fee (0 for free)"
                            className="border px-4 py-3 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-gray-700 outline-none transition"
                            value={formData.courseFee}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    courseFee: e.target.value
                                })
                            }
                        />

                        <input
                            type="text"
                            placeholder="Image URL"
                            className="border px-4 py-3 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-gray-700 outline-none transition"
                            value={formData.image}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    image: e.target.value
                                })
                            }
                        />

                        <textarea
                            required
                            placeholder="Course Description"
                            className="border px-4 py-3 rounded-lg text-sm sm:text-base md:col-span-2 h-32 focus:ring-2 focus:ring-gray-700 outline-none transition"
                            value={formData.description}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    description: e.target.value
                                })
                            }
                        />

                        <button
                            type="submit"
                            className="md:col-span-2 bg-gray-900 text-white font-bold text-sm sm:text-base py-3 mt-2 rounded-lg hover:bg-black transition shadow-md"
                        >
                            Publish Course
                        </button>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {/* Courses */}
                <div className="flex flex-col min-w-0">
                    <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6 text-gray-800 flex items-center gap-2 sm:gap-3">
                        <span className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-100 text-gray-600 text-xs sm:text-sm shrink-0">
                            {courses.length}
                        </span>

                        All Courses
                    </h2>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <ul className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
                            {courses.length === 0 ? (
                                <li className="p-5 sm:p-6 text-gray-500 text-sm sm:text-base text-center">
                                    No courses created yet.
                                </li>
                            ) : (
                                courses.map((course) => (
                                    <li
                                        key={course._id}
                                        className="p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-gray-50 transition border-b border-gray-100 last:border-0"
                                    >
                                        <div className="min-w-0 w-full">
                                            <h4 className="font-bold text-sm sm:text-base text-gray-900 mb-1 leading-tight break-words">
                                                {course.title}
                                            </h4>

                                            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-500">
                                                <span className="font-medium">
                                                    {course.category}
                                                </span>

                                                <span className="font-medium">
                                                    ₹{course.courseFee}
                                                </span>

                                                <span className="font-medium">
                                                    {new Date(
                                                        course.date
                                                    ).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() =>
                                                handleDeleteCourse(
                                                    course._id
                                                )
                                            }
                                            className="w-full sm:w-auto text-red-500 hover:text-white hover:bg-red-500 border border-red-200 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition shadow-sm shrink-0"
                                        >
                                            Delete
                                        </button>
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>
                </div>

                {/* Enrolls */}
                <div className="flex flex-col min-w-0">
                    <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6 text-gray-800 flex items-center gap-2 sm:gap-3">
                        <span className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-yellow-100 text-yellow-700 text-xs sm:text-sm font-bold shrink-0">
                            {enrolls.length}
                        </span>

                        Enrollment Requests
                    </h2>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <ul className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
                            {enrolls.length === 0 ? (
                                <li className="p-5 sm:p-6 text-gray-500 text-sm sm:text-base text-center">
                                    No enrolls yet.
                                </li>
                            ) : (
                                enrolls.map((enroll) => (
                                    <li
                                        key={enroll._id}
                                        className={`p-4 sm:p-6 hover:bg-gray-50 transition border-l-4 ${
                                            enroll.status === 'pending'
                                                ? 'border-l-yellow-400'
                                                : enroll.status === 'confirmed'
                                                    ? 'border-l-green-400'
                                                    : 'border-l-red-400'
                                        }`}
                                    >
                                        <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-3">
                                            <h4 className="font-bold text-gray-900 text-base sm:text-lg leading-tight break-words min-w-0">
                                                {enroll.courseId?.title ||
                                                    'Deleted Course'}
                                            </h4>

                                            <div className="flex flex-row sm:flex-col gap-1 items-start sm:items-end shrink-0">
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
                                                                ? 'bg-indigo-100 text-indigo-700'
                                                                : 'bg-gray-200 text-gray-800'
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

                                        <div className="bg-gray-50 rounded-lg p-3 mb-3 border border-gray-100 text-xs sm:text-sm overflow-hidden">
                                            <p className="text-gray-700 flex flex-wrap items-center gap-2 mb-1">
                                                <span className="font-bold w-16 sm:w-20 text-gray-500 uppercase text-[10px] sm:text-xs">
                                                    User:
                                                </span>

                                                <span className="font-semibold break-words">
                                                    {enroll.userId?.name}
                                                </span>

                                                <span className="text-gray-400 break-all">
                                                    ({enroll.userId?.email})
                                                </span>
                                            </p>

                                            <p className="text-gray-700 flex items-center gap-2 mb-1">
                                                <span className="font-bold w-16 sm:w-20 text-gray-500 uppercase text-[10px] sm:text-xs shrink-0">
                                                    Amount:
                                                </span>

                                                <span
                                                    className={`font-semibold ${
                                                        enroll.amount === 0
                                                            ? 'text-green-600'
                                                            : ''
                                                    }`}
                                                >
                                                    {enroll.amount === 0
                                                        ? 'Free'
                                                        : `₹${enroll.amount}`}
                                                </span>
                                            </p>

                                            <p className="text-gray-700 flex flex-wrap items-center gap-2 mb-1">
                                                <span className="font-bold w-16 sm:w-20 text-gray-500 uppercase text-[10px] sm:text-xs">
                                                    Enrolled:
                                                </span>

                                                <span>
                                                    {new Date(
                                                        enroll.enrollAt
                                                    ).toLocaleString()}
                                                </span>
                                            </p>
                                        </div>

                                        {/* Pending Enrollment Actions */}
                                        {enroll.status === 'pending' && (
                                            <div className="flex flex-col sm:flex-row flex-wrap gap-2 mt-2">
                                                <button
                                                    onClick={() =>
                                                        handleConfirmEnroll(
                                                            enroll._id
                                                        )
                                                    }
                                                    className="flex-1 min-w-[120px] bg-green-50 text-green-700 hover:bg-green-600 hover:text-white border border-green-200 text-xs sm:text-sm font-bold py-2.5 px-3 rounded-lg shadow-sm transition"
                                                >
                                                    ✓ Confirm as Paid
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleCancelEnroll(
                                                            enroll._id
                                                        )
                                                    }
                                                    className="w-full sm:w-[80px] bg-red-50 text-red-600 hover:bg-red-500 hover:text-white border border-red-200 text-xs sm:text-sm font-bold py-2.5 px-3 rounded-lg transition"
                                                >
                                                    ✕ Reject
                                                </button>
                                            </div>
                                        )}

                                        {/* Confirmed Enrollment Action */}
                                        {enroll.status === 'confirmed' &&
                                            enroll.paymentStatus === 'paid' && (
                                                <div className="mt-2">
                                                    <button
                                                        onClick={() =>
                                                            handleCancelEnroll(
                                                                enroll._id
                                                            )
                                                        }
                                                        className="w-full bg-red-50 text-red-600 hover:bg-red-500 hover:text-white border border-red-200 text-xs sm:text-sm font-bold py-2.5 px-3 rounded-lg transition"
                                                    >
                                                        ✕ Cancel Enrollment
                                                    </button>
                                                </div>
                                            )}
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;