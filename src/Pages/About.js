import { FaArrowRight } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { FaWallet } from "react-icons/fa6";
import { FaMoneyBillTransfer } from "react-icons/fa6";
import { FaBullseye } from "react-icons/fa6";
import { FaChartPie } from "react-icons/fa6";
import { FaFileLines } from "react-icons/fa6";
import { FaUserCheck } from "react-icons/fa6";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

function About() {
    return (
        <>
            <Header/>
            <section className="about-hero-section">
                <div className="hero-content">
                    <h1>About Us</h1>
                    <p>Learn how ExpenseEase helps you manage your money smarter.</p>
                </div>
            </section>
            <section className="about-section">
                <div className="about-container">
                    <div className="about-content">
                        <span className="about-subtitle">ABOUT OUR SYSTEM</span>
                        <h2>
                            Manage Your Money,
                            <span> Build Your Future</span>
                        </h2>
                        <p className="about-description">
                            ExpenseEase is a simple and user-friendly platform
                            designed to help users manage their personal finances.
                        </p>
                        <p className="about-description">
                            Track income, record expenses, manage budgets and
                            understand your spending habits in one place.
                        </p>
                        <div className="about-points">
                            <div className="about-point">
                                <FaCheckCircle />
                                <span>Easy Income & Expense Tracking</span>
                            </div>
                            <div className="about-point">
                                <FaCheckCircle />
                                <span>Smart Budget Management</span>
                            </div>
                            <div className="about-point">
                                <FaCheckCircle />
                                <span>Detailed Financial Reports</span>
                            </div>
                            <div className="about-point">
                                <FaCheckCircle />
                                <span>User-Friendly Interface</span>
                            </div>
                        </div>
                        <a href="/features" className="about-btn">
                            Discover More <FaArrowRight />
                        </a>
                    </div>
                    <div className="about-image">
                        <img src={require("../Assets/Images/about.jpeg")} alt="Expense Tracking System" />
                    </div>
                </div>
            </section>
            <section className="objectives-section section-pad">
                <div className="section-heading">
                    <span className="section-label">OUR PURPOSE</span>
                    <h2>Project <span>Objectives</span></h2>
                    <p>Our main goals for making financial management easier.</p>
                </div>
                <div className="objective-grid">
                    <div className="objective-card">
                        <FaWallet />
                        <h3>Track Transactions</h3>
                        <p>Maintain daily income and expense records.</p>
                    </div>
                    <div className="objective-card">
                        <FaMoneyBillTransfer />
                        <h3>Expense Categories</h3>
                        <p>Organize expenses into food, travel, shopping and bills.</p>
                    </div>
                    <div className="objective-card">
                        <FaChartPie />
                        <h3>Balance Calculation</h3>
                        <p>Calculate total income, expenses and remaining balance.</p>
                    </div>
                    <div className="objective-card">
                        <FaBullseye />
                        <h3>Budget Management</h3>
                        <p>Help users create and manage monthly budgets.</p>
                    </div>
                    <div className="objective-card">
                        <FaFileLines />
                        <h3>Financial Reports</h3>
                        <p>Generate daily, weekly and monthly expense reports.</p>
                    </div>
                    <div className="objective-card">
                        <FaUserCheck />
                        <h3>Easy to Use</h3>
                        <p>Provide a simple and user-friendly interface.</p>
                    </div>
                </div>
            </section>
            <Footer/>
        </>
    );
}
export default About;