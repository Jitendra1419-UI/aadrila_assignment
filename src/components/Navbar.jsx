import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { menuItems, ImageData } from '../data/data';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'bg-white/80 backdrop-blur-md shadow-sm py-4'
                    : 'bg-transparent py-6'
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <img
                        src={ImageData.LogoData}
                        alt="Logo"
                        className="cursor-pointer nav-logo"
                    />
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-8 font-light text-slate-500">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.link}
                            className={({ isActive }) =>
                                `transition-colors ${
                                    isActive ? 'active font-medium' : ''
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <button className="bg-primary text-white px-7 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-primary/25 cursor-pointer">
                        Get Demo
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white border-b py-4 px-6 flex flex-col gap-4 shadow-xl">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.link}
                            onClick={() => setMobileMenuOpen(false)}
                            className={({ isActive }) =>
                                `text-slate-600 font-medium py-2 ${
                                    isActive ? 'active text-primary' : ''
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                    <div className="flex border-t pt-4 gap-4 flex-col">
                        <button className="bg-primary text-white py-5 text-medium font-medium rounded-lg w-full cursor-pointer">
                            Get Demo
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
