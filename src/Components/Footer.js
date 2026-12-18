import React from "react";
import { Link } from "react-router-dom";
import {
    FaWallet,
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
    FaEnvelope,
    FaPhone,
    FaLocationDot,
    FaArrowRight
} from "react-icons/fa6";

function Footer() {
    return (
        <footer className="footer-section">
            <div className="footer-container">
                <div className="footer-about">
                    <h2><FaWallet /> Expense Tracker</h2>
                    <p>
                        Manage your money smartly. Track your income,
                        control your expenses and achieve your financial goals.
                    </p>
                    <div className="social-links">
                        <a href="#"><FaFacebookF /></a>
                        <a href="#"><FaInstagram /></a>
                        <a href="#"><FaTwitter /></a>
                        <a href="#"><FaLinkedinIn /></a>
                    </div>
                </div>
                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">About Us</a></li>
                        <li><a href="/services">Services</a></li>
                        <li><a href="/features">Features</a></li>
                        <li><a href="/login">Dashboard</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>
                <div className="footer-links">
                    <h3>Our Features</h3>
                    <ul>
                        <li><a href="#">Income Tracking</a></li>
                        <li><a href="#">Expense Management</a></li>
                        <li><a href="#">Budget Planning</a></li>
                        <li><a href="#">Financial Reports</a></li>
                        <li><a href="#">Transaction History</a></li>
                    </ul>
                </div>
                <div className="footer-contact">
                    <h3>Contact Us</h3>
                    <p><FaLocationDot /> Surat, Gujarat, India</p>
                    <p><FaPhone /> +91 98765 43210</p>
                    <p><FaEnvelope /> support@expensetracker.com</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>
                    © 2026 <span>Expense Tracker</span>. All Rights Reserved.
                </p>
                <p>Designed for better financial management.</p>
            </div>
        </footer>
    );
}

export default Footer;