import React from "react";
import { NavLink, Link } from "react-router-dom";
import {
    FaWallet,
    FaGauge,
    FaMoneyBillTransfer,
    FaMoneyBillWave,
    FaUsers,
    FaChartPie,
    FaComments,
    FaUserGear,
    FaRightFromBracket
} from "react-icons/fa6";

function AdminSidebar() {
    return (
        <div className="admin-sidebar">

            <div className="admin-sidebar-logo">
                <FaWallet />
                <h2>Expense Tracker</h2>
            </div>

            <div className="admin-sidebar-profile">
                <div className="admin-profile-icon">
                    <FaUserGear />
                </div>

                <div>
                    <h3>Admin</h3>
                    <p>Administrator</p>
                </div>
            </div>

            <div className="admin-menu">

                <h4>MAIN MENU</h4>

                <NavLink to="/admindashboard">
                    <FaGauge />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/adminexpenses">
                    <FaMoneyBillTransfer />
                    <span>View Expenses</span>
                </NavLink>

                <NavLink to="/adminincome">
                    <FaMoneyBillWave />
                    <span>View Income</span>
                </NavLink>

                <NavLink to="/adminaccounts">
                    <FaUsers />
                    <span>Manage Accounts</span>
                </NavLink>

                <NavLink to="/adminreports">
                    <FaChartPie />
                    <span>Generate Reports</span>
                </NavLink>

                <NavLink to="/adminfeedback">
                    <FaComments />
                    <span>Manage Feedback</span>
                </NavLink>

                <NavLink to="/adminprofile">
                    <FaUserGear />
                    <span>Manage Profile</span>
                </NavLink>

            </div>

            <div className="admin-sidebar-logout">
                <Link to="/adminlogout">
                    <FaRightFromBracket />
                    <span>Logout</span>
                </Link>
            </div>

        </div>
    );
}

export default AdminSidebar;