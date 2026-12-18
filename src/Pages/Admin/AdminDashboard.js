import React from "react";
import AdminSidebar from "../../Components/AdminSidebar";
import { Link } from "react-router-dom";
import {
    FaUsers,
    FaArrowUp,
    FaArrowDown,
    FaSearch,
    FaBell,
    FaUserShield,
    FaChartLine,
    FaCreditCard,
    FaArrowRight,
    FaChartPie
} from "react-icons/fa";

function AdminDashboard() {
    return (
        <div className="admin-dashboard">

            <AdminSidebar />

            <div className="admin-main-content">

                {/* Topbar */}
                <div className="admin-topbar">

                    <div className="admin-breadcrumb">
                        <Link to="/">Home</Link>
                        <span>/</span>
                        <Link to="/admindashboard">Dashboard</Link>
                    </div>

                    <div className="admin-topbar-right">

                        <div className="admin-search">
                            <input type="text" placeholder="Search..." />
                            <FaSearch />
                        </div>

                        <FaBell className="topbar-icon" />

                        <div className="admin-profile">
                            <FaUserShield />
                        </div>

                    </div>
                </div>

                {/* Welcome Banner */}
                <div className="admin-welcome-banner">

                    <div className="welcome-content">
                        <span>ADMIN DASHBOARD</span>
                        <h2>Welcome Admin!</h2>
                        <p>
                            Manage users, monitor income and expenses,
                            and view your system activities.
                        </p>
                    </div>

                    <div className="welcome-icon">
                        <FaChartPie />
                    </div>

                </div>

                {/* Overview */}
                <div className="admin-overview-section">

                    <div className="admin-section-title">
                        <h2>Overview</h2>
                        <p>Overall system statistics</p>
                    </div>

                    <div className="admin-stats">

                        <div className="admin-stat-card">
                            <div className="stat-icon users-icon">
                                <FaUsers />
                            </div>
                            <div>
                                <p>Total Users</p>
                                <h2>--</h2>
                                <span>Registered users</span>
                            </div>
                        </div>

                        <div className="admin-stat-card">
                            <div className="stat-icon income-icon">
                                <FaArrowUp />
                            </div>
                            <div>
                                <p>Total Income</p>
                                <h2>₹ --</h2>
                                <span>All income records</span>
                            </div>
                        </div>

                        <div className="admin-stat-card">
                            <div className="stat-icon expense-icon">
                                <FaArrowDown />
                            </div>
                            <div>
                                <p>Total Expenses</p>
                                <h2>₹ --</h2>
                                <span>All expense records</span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bottom Sections */}
                <div className="admin-bottom-section">

                    {/* Financial Overview */}
                    <div className="admin-panel financial-panel">

                        <div className="admin-panel-heading">
                            <div>
                                <h2>Financial Overview</h2>
                                <p>Income and expense summary</p>
                            </div>
                            <FaChartLine />
                        </div>

                        <div className="financial-summary">

                            <div>
                                <span>Total Income</span>
                                <h3>₹ --</h3>
                            </div>

                            <div>
                                <span>Total Expenses</span>
                                <h3>₹ --</h3>
                            </div>

                        </div>

                        <div className="admin-chart-empty">
                            <FaChartLine />
                            <p>No financial records available</p>
                        </div>

                    </div>

                    {/* Recent Transactions */}
                    <div className="admin-panel recent-panel">

                        <div className="admin-panel-heading">
                            <div>
                                <h2>Recent Transactions</h2>
                                <p>Latest user transactions</p>
                            </div>

                            <button className="view-all-btn">
                                View All <FaArrowRight />
                            </button>
                        </div>

                        <div className="recent-empty">
                            <FaCreditCard />
                            <h3>No Transactions Yet</h3>
                            <p>Recent transactions will appear here.</p>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
}

export default AdminDashboard;