import React from "react";
import AdminSidebar from "../../Components/AdminSidebar";

import {
    FaUsers,
    FaWallet,
    FaCreditCard,
    FaArrowUp,
    FaArrowDown,
    FaMoneyBillWave,
    FaArrowRight,
    FaChartPie
} from "react-icons/fa6";

function AdminDashboard() {
    return (
        <div className="admin-dashboard">

            <AdminSidebar />

            <div className="admin-main-content">

                {/* Topbar */}
                <div className="admin-topbar">
                    <div>
                        <h1>Admin Dashboard</h1>
                        <p>Welcome back! Here is your system overview.</p>
                    </div>
                </div>

                {/* Statistics Cards */}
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
                            <span>All user income records</span>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="stat-icon expense-icon">
                            <FaArrowDown />
                        </div>
                        <div>
                            <p>Total Expenses</p>
                            <h2>₹ --</h2>
                            <span>All user expense records</span>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="stat-icon transaction-icon">
                            <FaCreditCard />
                        </div>
                        <div>
                            <p>Total Transactions</p>
                            <h2>--</h2>
                            <span>Recorded transactions</span>
                        </div>
                    </div>

                </div>

                {/* Payment Methods */}
                <div className="payment-section">

                    <div className="admin-section-heading">
                        <div>
                            <h2>Payment Methods</h2>
                            <p>Available payment methods</p>
                        </div>
                    </div>

                    <div className="payment-method-cards">

                        <div className="payment-card">
                            <div className="payment-icon upi-icon">
                                <FaWallet />
                            </div>
                            <div>
                                <h3>UPI</h3>
                                <h2>--</h2>
                                <p>Transactions</p>
                            </div>
                        </div>

                        <div className="payment-card">
                            <div className="payment-icon credit-icon">
                                <FaCreditCard />
                            </div>
                            <div>
                                <h3>Credit Card</h3>
                                <h2>--</h2>
                                <p>Transactions</p>
                            </div>
                        </div>

                        <div className="payment-card">
                            <div className="payment-icon debit-icon">
                                <FaCreditCard />
                            </div>
                            <div>
                                <h3>Debit Card</h3>
                                <h2>--</h2>
                                <p>Transactions</p>
                            </div>
                        </div>

                        <div className="payment-card">
                            <div className="payment-icon cash-icon">
                                <FaMoneyBillWave />
                            </div>
                            <div>
                                <h3>Cash / Others</h3>
                                <h2>--</h2>
                                <p>Transactions</p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="admin-transactions">

                    <div className="admin-section-heading">
                        <div>
                            <h2>Recent Transactions</h2>
                            <p>Latest income and expense records</p>
                        </div>

                        <button className="view-all-btn">
                            View All <FaArrowRight />
                        </button>
                    </div>

                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>User Name</th>
                                    <th>Category</th>
                                    <th>Amount</th>
                                    <th>Payment Method</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td colSpan="6" className="empty-table">
                                        <FaChartPie />
                                        <p>No transactions available</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default AdminDashboard;