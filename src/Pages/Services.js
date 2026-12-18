import { FaMoneyBillTransfer, FaWallet, FaBullseye, FaChartPie, FaMagnifyingGlass, FaTags } from "react-icons/fa6";
import React, { useRef } from "react";
import Slider from "react-slick";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

function Services() {
    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000
    };
    return (
        <>
            <Header/>
            <section className="page-hero">
                <div className="page-hero-content"><span>MANAGE YOUR FINANCES</span><h1>Our Services</h1><p>Everything you need to organize your daily financial activity.</p></div>
            </section>
            <section className="features-section section-pad">
                <div className="section-heading"><span className="section-label">WHAT WE PROVIDE</span><h2>Services for Better <span>Money Management</span></h2><p>Manage your personal financial records through these system modules.</p></div>
                <div className="feature-grid">
                    <div className="slider-container">
                        <Slider {...settings}>
                            <div>
                                <div className="feature-card"><FaMoneyBillTransfer />
                                    <h3>Income Management</h3>
                                    <p>Add, view, update and delete income records. Maintain different income sources.</p>
                                </div>
                            </div>
                            <div>
                                <div className="feature-card"><FaWallet />
                                    <h3>Expense Management</h3>
                                    <p>Record daily expenses with amount, date, category and description.</p>
                                </div>
                            </div>
                            <div>
                                <div className="feature-card"><FaTags />
                                    <h3>Category Management</h3>
                                    <p>Create, view, update and delete categories to organize expenses.</p>
                                </div>
                            </div>
                            <div>
                                <div className="feature-card"><FaBullseye />
                                    <h3>Budget Management</h3>
                                    <p>Set monthly and category-wise budgets and monitor actual spending.</p>
                                </div>
                            </div>
                            <div>
                                <div className="feature-card"><FaChartPie />
                                    <h3>Report Generation</h3>
                                    <p>Generate daily, monthly, yearly and category-wise financial reports.</p>
                                </div>
                            </div>
                            <div>
                                <div className="feature-card"><FaMagnifyingGlass />
                                    <h3>Search & Filter</h3>
                                    <p>Find transaction records by date, category or amount.</p>
                                </div>
                            </div>
                        </Slider>
                        </div>
                </div>
            </section>
            <Footer/>
        </>
    );
}
export default Services;