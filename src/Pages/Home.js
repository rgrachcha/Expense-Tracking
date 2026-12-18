import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowRight } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaWallet } from "react-icons/fa6";
import { FaMoneyBillTransfer } from "react-icons/fa6";
import { FaBullseye } from "react-icons/fa6";
import { FaChartPie } from "react-icons/fa6";
import { FaClock } from "react-icons/fa6";
import { FaChartLine } from "react-icons/fa6";
import { FaShieldHalved } from "react-icons/fa6";
import { FaFileLines } from "react-icons/fa6";
import { FaPenToSquare } from "react-icons/fa6";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

function Home() {
    return (
        <>
            <Header/>
            <section className="hero-section" id="home">
                <div className="hero-container">
                        <div>
                            <div>
                                <img src={require("../Assets/Images/img4.jpeg")} alt="Slide 1" />
                            </div>
                        </div>
                    <div className="hero-overlay"></div>
                </div>
                <div className="hero-content">
                    <span className="hero-tag">TAKE CONTROL OF YOUR MONEY</span>
                    <h1>Manage Your Money <br/><span>Smartly</span></h1>
                    <p>
                        ExpenseEase turns daily spending into clear, calm financial decisions — categories, 
                        budgets, bills <br></br> and goals in one place
                        and take control of your financial future.
                    </p>
                    <Link to="/register" className="hero-btn">
                        Get Started <FaArrowRight />
                    </Link>
                </div>
            </section>
            <section className="intro-strip">
                <div><strong>Income</strong><span>Keep all income records organized</span></div>
                <div><strong>Expenses</strong><span>Know where your money goes</span></div>
                <div><strong>Budget</strong><span>Monitor your monthly spending</span></div>
                <div><strong>Reports</strong><span>Understand your financial activity</span></div>
            </section>
            <section className="how-section section-pad">
                <div className="section-heading">
                    <span className="section-label">SIMPLE PROCESS</span>
                    <h2>How It <span>Works</span></h2>
                    <p>Start organizing your money in a few simple steps.</p>
                </div>
                <div className="steps-grid">
                    <div className="step-card"><div className="step-icon"><FaWallet /></div><span className="step-number">01</span><h3>Create Your Account</h3><p>Register with your name, email and password to access your personal account.</p></div>
                    <div className="step-card"><div className="step-icon"><FaMoneyBillTransfer /></div><span className="step-number">02</span><h3>Record Transactions</h3><p>Manually add your income and expenses with amount, date, category and description.</p></div>
                    <div className="step-card"><div className="step-icon"><FaBullseye /></div><span className="step-number">03</span><h3>Set Your Budget</h3><p>Set a monthly or category-wise budget and monitor your actual spending.</p></div>
                    <div className="step-card"><div className="step-icon"><FaChartPie /></div><span className="step-number">04</span><h3>View Reports</h3><p>Review daily, monthly and yearly summaries to understand your finances.</p></div>
                </div>
            </section>
            <section className="why-section section-pad">
                <div className="section-heading">
                    <span className="section-label">WHY EXPENSEEASE</span>
                    <h2>Why Choose <span>Us?</span></h2>
                    <p>A simple way to build better financial management habits.</p>
                </div>
                <div className="why-grid">
                    <div className="why-card"><FaClock /><div><h3>Save Time</h3><p>Keep records organized and reduce manual calculations.</p></div></div>
                    <div className="why-card"><FaChartLine /><div><h3>Better Money Control</h3><p>Understand your spending and identify unnecessary expenses.</p></div></div>
                    <div className="why-card"><FaShieldHalved /><div><h3>Organized Records</h3><p>Maintain your income and expense information in one place.</p></div></div>
                    <div className="why-card"><FaFileLines /><div><h3>Quick Reports</h3><p>Review financial summaries for different time periods.</p></div></div>
                    <div className="why-card"><FaPenToSquare /><div><h3>Easy Updates</h3><p>Edit or remove records when transaction details change.</p></div></div>
                    <div className="why-card"><FaBullseye /><div><h3>Budget Awareness</h3><p>Set spending limits and keep track of your budget.</p></div></div>
                </div>
            </section>
            <section className="cta-section">
                <div><span className="section-label">START TODAY</span><h2>Take the First Step Towards<br />Smarter Money Management</h2><p>Keep track of your income, expenses and budgets with ExpenseEase.</p></div>
                <Link to="/register" className="primary-btn">Create Account <FaArrowRight /></Link>
            </section>
            <Footer/>
        </>
    );
}
export default Home;