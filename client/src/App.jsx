import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import CourseDetail from './pages/CourseDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailed from './pages/PaymentFailed';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />

                <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<Home />} />

                        <Route path="/about" element={<About />} />

                        <Route path="/contact" element={<Contact />} />

                        <Route
                            path="/courses/:id"
                            element={<CourseDetail />}
                        />

                        <Route
                            path="/login"
                            element={<Login />}
                        />

                        <Route
                            path="/register"
                            element={<Register />}
                        />

                        {/* User Dashboard */}
                        <Route
                            path="/dashboard"
                            element={<UserDashboard />}
                        />

                        {/* Admin Dashboard */}
                        <Route
                            path="/admin"
                            element={<AdminDashboard />}
                        />

                        {/* Existing Status Pages */}
                        <Route
                            path="/payment-success"
                            element={<PaymentSuccess />}
                        />

                        <Route
                            path="/payment-failed"
                            element={<PaymentFailed />}
                        />

                        {/* 404 */}
                        <Route
                            path="*"
                            element={
                                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mt-12 sm:mt-20 px-4">
                                    404 - Page Not Found
                                </h1>
                            }
                        />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;