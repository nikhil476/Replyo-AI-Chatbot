import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Topbar.css";

function Topbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className={`topbar-wrapper ${scrolled ? "scrolled" : ""}`}>
            <header className="topbar">
                <Link to="/" className="logo-link">
                    <div className="logo">Replyo<span>.</span></div>
                </Link>

                <nav className="nav-links">
                    <div className="nav-dropdown">
                        <a href="#product">Products <span>⌄</span></a>

                        <div className="dropdown-menu">
                            <a href="#b2b">B2B & Service Businesses</a>
                            <a href="#d2c">D2C & Growing Brands</a>
                        </div>
                    </div>

                    <a href="#features">Features</a>
                    <a href="#how-it-works">My Services</a>
                </nav>

                <a href="/contact" className="nav-cta">
                   Build Yours <span>→</span>
                </a>
            </header>
        </div>
    );
}

export default Topbar;