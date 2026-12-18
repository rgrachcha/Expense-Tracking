import React from "react";
import { Link } from "react-router-dom";
import {
    FaWallet,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaLock,
    FaArrowRight
} from "react-icons/fa6";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

function Register() {
    return (
        <>
        <Header/>
        <section className="login-section">

            <div className="login-container register-container">

                {/* Register Form */}

                <div className="login-form-container register-form-container">
                    <div className="login-heading">
                        <h1>Create Account</h1>
                        <p>Start managing your money smartly.</p>
                    </div>

                    <form className="login-form">

                        <div className="login-input-group">
                            <label>Full Name</label>
                            <div className="login-input">
                                <FaUser />
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>
                        </div>

                        <div className="login-input-group">
                            <label>Email Address</label>
                            <div className="login-input">
                                <FaEnvelope />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                        </div>

                        <div className="login-input-group">
                            <label>Mobile Number</label>
                            <div className="login-input">
                                <FaPhone />
                                <input
                                    type="tel"
                                    placeholder="Enter your mobile number"
                                    maxLength="10"
                                    required
                                />
                            </div>
                        </div>

                        <div className="login-input-group">
                            <label>Password</label>
                            <div className="login-input">
                                <FaLock />
                                <input
                                    type="password"
                                    placeholder="Create password"
                                    required
                                />
                            </div>
                        </div>

                        <div className="login-input-group">
                            <label>Confirm Password</label>
                            <div className="login-input">
                                <FaLock />
                                <input
                                    type="password"
                                    placeholder="Confirm password"
                                    required
                                />
                            </div>
                        </div>

                        <div className="register-terms">
                            <input type="checkbox" required />
                            <span>I agree to the Terms and Conditions</span>
                        </div>

                        <button type="submit" className="login-btn">
                            Create Account <FaArrowRight />
                        </button>

                        <p className="register-text">
                            Already have an account?
                            <Link to="/login"> Login</Link>
                        </p>

                    </form>
                </div>

                {/* Right Image */}

                <div className="login-image-container">

                    <img
                        src={require("../Assets/Images/img8.jpeg")}
                        alt="Expense Management"
                    />

                </div>

            </div>

        </section>
        <Footer/>
        </>
    );
}

export default Register;