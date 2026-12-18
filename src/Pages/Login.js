import React from "react";
import { Link } from "react-router-dom";
import {
    FaWallet,
    FaEnvelope,
    FaLock,
    FaEye,
    FaArrowRight
} from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

function Login() {
    return (
        <>
        <Header />
        <section className="login-section">

            <div className="login-container">

                {/* Login Form */}

                <div className="login-form-container">

                    <div className="login-heading">
                        <h1>Welcome Back!</h1>
                        <p>Login to manage your money smartly.</p>
                    </div>

                    <form className="login-form">

                        <button type="button" className="google-btn">
                            <FcGoogle />
                            Continue with Google
                        </button>

                        <div className="login-divider">
                            <span>or login with email</span>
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
                            <label>Password</label>
                            <div className="login-input">
                                <FaLock />
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    required
                                />
                                <FaEye />
                            </div>
                        </div>

                        <div className="login-options">
                            <label>
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <Link to="/forgot-password">
                                Forgot password?
                            </Link>
                        </div>

                        <button type="submit" className="login-btn">
                            Login <FaArrowRight />
                        </button>

                        <p className="register-text">
                            Don't have an account?
                            <Link to="/register"> Register</Link>
                        </p>

                    </form>
                </div>

                {/* Right Image Section */}

                <div className="login-image-container">

                    <img
                        src={require("../Assets/Images/img8.jpeg")}
                        alt="Expense Management"
                    />

                </div>

            </div>

        </section>
        <Footer />
        </>
    );
}

export default Login;