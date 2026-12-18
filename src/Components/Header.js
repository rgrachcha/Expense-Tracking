import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

function Header(){
    return(
        <>
            <header className="header-section">
                <div className="header-container">
                    <a href="/" class="logo">ExpenseEase</a>
                    <nav className="navbar">
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/features">Features</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </nav>
                    <Link to="/login" className="header-btn">Login <FaArrowRight /></Link>
                </div>
            </header>
        </>
    );
}
export default Header;