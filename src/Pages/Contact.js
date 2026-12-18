import { FaLocationDot, FaPhone, FaEnvelope, FaClock, FaUser, FaPaperPlane } from "react-icons/fa6";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

function Contact() {
    return (
        <>
            <Header />

            <section className="contact-hero">
                <div className="contact-hero-content">
                    <span>GET IN TOUCH</span>
                    <h1>Contact Us</h1>
                    <p>We are here to help you manage your finances better.</p>
                </div>
            </section>

            <section className="contact-section">

                <div className="section-heading">
                    <span className="section-label">CONTACT INFORMATION</span>
                    <h2>Let's Start a <span>Conversation</span></h2>
                    <p>Have questions? We would love to hear from you.</p>
                </div>
                <div className="contact-info-container">
                    <div className="contact-info-card">
                        <FaLocationDot />
                        <h3>Our Address</h3>
                        <p>Surat, Gujarat</p>
                    </div>

                    <div className="contact-info-card">
                        <FaPhone />
                        <h3>Phone Number</h3>
                        <p>+91 98765 43210</p>
                    </div>

                    <div className="contact-info-card">
                        <FaEnvelope />
                        <h3>Email Address</h3>
                        <p>support@expensetracker.com</p>
                    </div>
                </div>

                <div className="contact-main-container">

                    <div className="contact-form">
                        <span className="section-label">SEND A MESSAGE</span>
                        <h2>Get In Touch With Us</h2>
                        <p>Fill in your details and send us your message.</p>

                        <form>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input type="text" placeholder="Enter your name" required />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" placeholder="Enter your email" required />
                            </div>

                            <div className="form-group">
                                <label>Subject</label>
                                <input type="text" placeholder="Enter subject" required />
                            </div>

                            <div className="form-group">
                                <label>Message</label>
                                <textarea rows="5" placeholder="Write your message..." required></textarea>
                            </div>

                            <button type="submit" className="contact-btn">
                                Send Message <FaPaperPlane />
                            </button>
                        </form>
                    </div>

                    <div className="contact-map">
                        <h2>Find Us Here</h2>
                        <p>Visit our location on the map.</p>

                        <iframe
                            src="https://www.google.com/maps?q=Ahmedabad,Gujarat,India&output=embed"
                            width="100%"
                            height="450"
                            loading="lazy"
                            title="Our Location"
                        ></iframe>
                    </div>

                </div>

            </section>

            <Footer />
        </>
    );
}

export default Contact;