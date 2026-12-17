import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";

import { AuthProvider } from "../context/AuthContext";
import ProtectedRoute from "./ProtectedRoute";

// ==================================================
// PUBLIC
// ==================================================

import Landing from "../pages/Landing";
import NotFound from "../pages/NotFound";

// ==================================================
// AUTH
// ==================================================

import Login from "../pages/auth/Login";
import RegisterChoice from "../pages/auth/RegisterChoice";
import CustomerRegister from "../pages/auth/CustomerRegister";
import ProviderRegister from "../pages/auth/ProviderRegister";
import VerifyOTP from "../pages/auth/VerifyOTP";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

// ==================================================
// CUSTOMER
// ==================================================

import CustomerDashboard from "../pages/customer/Dashboard";
import CustomerProfile from "../pages/customer/Profile";

import Services from "../pages/customer/services/Services";
import ServiceDetails from "../pages/customer/services/ServiceDetails";

import Booking from "../pages/customer/bookings/Booking";
import BookingSuccess from "../pages/customer/bookings/BookingSuccess";
import MyBookings from "../pages/customer/bookings/MyBookings";

import Payment from "../pages/customer/payments/Payment";

import WriteReview from "../pages/customer/reviews/WriteReview";

import CustomerLayout from "../layouts/CustomerLayout";

// Customer Notifications
import Notifications from "../components/common/Notifications";

// ==================================================
// PROVIDER
// ==================================================

import ProviderDashboard from "../pages/provider/Dashboard";
import ProviderProfile from "../pages/provider/Profile";
import ProviderRequests from "../pages/provider/Requests";
import ProviderJobs from "../pages/provider/Jobs";
import ProviderEarnings from "../pages/provider/Earnings";
import ProviderReviews from "../pages/provider/Reviews";

import ProviderLayout from "../layouts/ProviderLayout";

// ==================================================
// ADMIN
// ==================================================

import AdminDashboard from "../pages/admin/Dashboard";
import AdminUsers from "../pages/admin/Users";
import AdminProviders from "../pages/admin/Providers";
import AdminBookings from "../pages/admin/Bookings";
import AdminReviews from "../pages/admin/Reviews";
import AdminServices from "../pages/admin/Services";

import AdminLayout from "../layouts/AdminLayout";


// ==================================================
// APP ROUTES
// ==================================================

function AppRoutes() {
    return (
        <BrowserRouter>

            <AuthProvider>

                <Routes>

                    {/* ==================================================
                        PUBLIC
                    ================================================== */}

                    <Route
                        path="/"
                        element={<Landing />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<RegisterChoice />}
                    />

                    <Route
                        path="/register/customer"
                        element={<CustomerRegister />}
                    />

                    <Route
                        path="/register/provider"
                        element={<ProviderRegister />}
                    />

                    <Route
                        path="/verify-otp"
                        element={<VerifyOTP />}
                    />

                    <Route
                        path="/forgot-password"
                        element={<ForgotPassword />}
                    />

                    <Route
                        path="/reset-password"
                        element={<ResetPassword />}
                    />


                    {/* ==================================================
                        CUSTOMER
                    ================================================== */}

                    <Route
                        path="/customer"
                        element={
                            <ProtectedRoute allowedRole="CUSTOMER">
                                <CustomerLayout />
                            </ProtectedRoute>
                        }
                    >

                        {/* /customer */}
                        <Route
                            index
                            element={
                                <CustomerDashboard />
                            }
                        />

                        {/* /customer/dashboard */}
                        <Route
                            path="dashboard"
                            element={
                                <CustomerDashboard />
                            }
                        />

                        {/* /customer/profile */}
                        <Route
                            path="profile"
                            element={
                                <CustomerProfile />
                            }
                        />

                        {/* /customer/services */}
                        <Route
                            path="services"
                            element={
                                <Services />
                            }
                        />

                        {/* /customer/services/:id */}
                        <Route
                            path="services/:id"
                            element={
                                <ServiceDetails />
                            }
                        />

                        {/* /customer/services/:id/book */}
                        <Route
                            path="services/:id/book"
                            element={
                                <Booking />
                            }
                        />

                        {/* /customer/services/:id/payment */}
                        <Route
                            path="services/:id/payment"
                            element={
                                <Payment />
                            }
                        />

                        {/* /customer/services/:id/booking-success */}
                        <Route
                            path="services/:id/booking-success"
                            element={
                                <BookingSuccess />
                            }
                        />

                        {/* /customer/bookings */}
                        <Route
                            path="bookings"
                            element={
                                <MyBookings />
                            }
                        />

                        {/* /customer/bookings/:id/review */}
                        <Route
                            path="bookings/:id/review"
                            element={
                                <WriteReview />
                            }
                        />

                        {/* /customer/notifications */}
                        <Route
                            path="notifications"
                            element={
                                <Notifications />
                            }
                        />

                    </Route>


                    {/* ==================================================
                        PROVIDER
                    ================================================== */}

                    <Route
                        path="/provider"
                        element={
                            <ProtectedRoute allowedRole="PROVIDER">
                                <ProviderLayout />
                            </ProtectedRoute>
                        }
                    >

                        {/* /provider */}
                        <Route
                            index
                            element={
                                <ProviderDashboard />
                            }
                        />

                        {/* /provider/dashboard */}
                        <Route
                            path="dashboard"
                            element={
                                <ProviderDashboard />
                            }
                        />

                        {/* /provider/requests */}
                        <Route
                            path="requests"
                            element={
                                <ProviderRequests />
                            }
                        />

                        {/* /provider/jobs */}
                        <Route
                            path="jobs"
                            element={
                                <ProviderJobs />
                            }
                        />

                        {/* /provider/earnings */}
                        <Route
                            path="earnings"
                            element={
                                <ProviderEarnings />
                            }
                        />

                        {/* /provider/reviews */}
                        <Route
                            path="reviews"
                            element={
                                <ProviderReviews />
                            }
                        />

                        {/* /provider/profile */}
                        <Route
                            path="profile"
                            element={
                                <ProviderProfile />
                            }
                        />

                    </Route>


                    {/* ==================================================
                        ADMIN
                    ================================================== */}

                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute allowedRole="ADMIN">
                                <AdminLayout />
                            </ProtectedRoute>
                        }
                    >

                        {/* /admin */}
                        <Route
                            index
                            element={
                                <AdminDashboard />
                            }
                        />

                        {/* /admin/dashboard */}
                        <Route
                            path="dashboard"
                            element={
                                <AdminDashboard />
                            }
                        />

                        {/* /admin/users */}
                        <Route
                            path="users"
                            element={
                                <AdminUsers />
                            }
                        />

                        {/* /admin/providers */}
                        <Route
                            path="providers"
                            element={
                                <AdminProviders />
                            }
                        />

                        {/* /admin/bookings */}
                        <Route
                            path="bookings"
                            element={
                                <AdminBookings />
                            }
                        />

                        {/* /admin/reviews */}
                        <Route
                            path="reviews"
                            element={
                                <AdminReviews />
                            }
                        />

                        {/* /admin/services */}
                        <Route
                            path="services"
                            element={
                                <AdminServices />
                            }
                        />

                    </Route>


                    {/* ==================================================
                        404
                    ================================================== */}

                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Routes>

            </AuthProvider>

        </BrowserRouter>
    );
}

export default AppRoutes;