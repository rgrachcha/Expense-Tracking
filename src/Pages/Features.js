import { FaWallet, FaMoneyBillTransfer, FaChartPie, FaBullseye, FaTags, FaFileLines, FaCalendarDays, FaMagnifyingGlass, FaBell,FaListCheck,FaCreditCard, FaClock, FaFilter } from "react-icons/fa6";
import Header from "../Components/Header";
import Footer from "../Components/Footer";


function Features() {
    return (
        <>
            <Header />
            <section className="page-hero">
                <div className="page-hero-content"><span>MANAGE YOUR FINANCES</span><h1>Our Features</h1><p>Everything you need to organize your daily financial activity.</p></div>
            </section>
            <section className="features-section section-pad">
                <div className="section-heading">
                    <h2>Everything You Need for <span>Smart Finance</span></h2>
                    <p>Manage your income, expenses and budgets with simple tools.</p>
                </div>
                <div className="feature-mini-section">
                    <div className="feature-mini-content">
                        <span className="feature-tag">01 - TRACKING</span>
                        <h2>Income & Expense Tracking</h2>
                        <p>
                            Keep all your financial transactions organized.
                            Easily record and manage your daily income and expenses.
                        </p>

                        <div className="feature-mini-points">
                            <div><FaMoneyBillTransfer /> Add Income Records</div>
                            <div><FaWallet /> Manage Daily Expenses</div>
                            <div><FaTags /> Organize Categories</div>
                        </div>
                    </div>

                    <div className="feature-mini-image">
                        <img src={require("../Assets/Images/img3.jpeg")} alt="Income and Expense Tracking" />
                    </div>
                </div>
                <div className="feature-mini-section">
                    <div className="feature-mini-image">
                        <img src={require("../Assets/Images/img5.jpeg")} alt="Budget Management" />
                    </div>

                    <div className="feature-mini-content">
                        <span className="feature-tag">02 - PLANNING</span>
                        <h2>Budget Management</h2>
                        <p>
                            Plan your monthly spending and manage your financial
                            activities according to your budget.
                        </p>

                        <div className="feature-mini-points">
                            <div><FaBullseye /> Set Monthly Budgets</div>
                            <div><FaChartPie /> Monitor Spending</div>
                            <div><FaCalendarDays /> Track Monthly Activity</div>
                        </div>
                    </div>
                </div>
                <div className="feature-mini-section">
                    <div className="feature-mini-content">
                        <span className="feature-tag">03 - ANALYSIS</span>
                        <h2>Reports & Analysis</h2>
                        <p>
                            Understand your financial activities through
                            organized reports and transaction details.
                        </p>

                        <div className="feature-mini-points">
                            <div><FaFileLines /> Daily & Monthly Reports</div>
                            <div><FaMagnifyingGlass /> Search & Filter Records</div>
                            <div><FaBell /> Budget Notifications</div>
                        </div>
                    </div>

                    <div className="feature-mini-image">
                        <img src={require("../Assets/Images/img6.jpeg")} alt="Financial Reports" />
                    </div>
                </div>
                <div className="feature-mini-section">
                    <div className="feature-mini-image">
                        <img src={require("../Assets/Images/img4.jpeg")} alt="Transaction Management" />
                    </div>

                    <div className="feature-mini-content">
                        <span className="feature-tag">04 - TRANSACTIONS</span>
                        <h2>Transaction Management</h2>
                        <p>
                            Manage all your income and expense transactions in one place.
                            Keep your financial records organized and updated.
                        </p>

                        <div className="feature-mini-points">
                            <div><FaListCheck /> View All Transactions</div>
                            <div><FaMoneyBillTransfer /> Update Transaction Records</div>
                            <div><FaCreditCard /> Maintain Payment Details</div>
                        </div>
                    </div>
                </div>
                <div className="feature-mini-section">
                    <div className="feature-mini-content">
                        <span className="feature-tag">05 - SEARCH</span>
                        <h2>Search & Filter Transactions</h2>
                        <p>
                            Find specific financial records easily using search and
                            filter options. Save time while managing transactions.
                        </p>

                        <div className="feature-mini-points">
                            <div><FaFilter /> Filter By Category</div>
                            <div><FaMagnifyingGlass /> Search Transaction Records</div>
                            <div><FaCalendarDays /> Filter By Date</div>
                        </div>
                    </div>

                    <div className="feature-mini-image">
                        <img src={require("../Assets/Images/img5.jpeg")} alt="Search and Filter" />
                    </div>
                </div>
                <div className="feature-mini-section">
                    <div className="feature-mini-image">
                        <img src={require("../Assets/Images/img6.jpeg")} alt="Financial Notifications" />
                    </div>

                    <div className="feature-mini-content">
                        <span className="feature-tag">06 - ALERTS</span>
                        <h2>Financial Notifications</h2>
                        <p>
                            Stay informed about your financial activities with
                            notifications and budget reminders.
                        </p>

                        <div className="feature-mini-points">
                            <div><FaBell /> Budget Limit Alerts</div>
                            <div><FaClock /> Monthly Budget Reminders</div>
                            <div><FaBullseye /> Spending Updates</div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

export default Features;