import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import CartDrawer from './CartDrawer';

function Header() {
    const [searchQuery, setSearchQuery] = useState('');
    const [hovered, setHovered] = useState(null);
    const [cartItemsCount, setCartItemsCount] = useState(3);
    const [showCart, setShowCart] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [touchDevice, setTouchDevice] = useState(false);

    // Sample cart data
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            title: "Summer T-Shirt",
            price: 29.99,
            qty: 2,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80"
        },
        {
            id: 2,
            title: "Denim Jeans",
            price: 49.99,
            qty: 1,
            image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80"
        }
    ]);

    // Detect touch device
    React.useEffect(() => {
        const isTouchDevice = () => {
            return (('ontouchstart' in window) ||
                (navigator.maxTouchPoints > 0) ||
                (navigator.msMaxTouchPoints > 0));
        };
        
        setTouchDevice(isTouchDevice());
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        console.log('Searching for:', searchQuery);
    };

    const handleCartClick = () => {
        setShowCart(true);
        console.log('Cart clicked');
    };

    // Simple dropdown list data
    const menuData = {
        HOME: ["New Arrivals", "Best Sellers", "Special Offers", "Clearance"],
        SHOP: ["Women", "Men", "Kids", "Accessories", "Sale"],
        ABOUT: ["Our Story", "Our Team", "Sustainability", "Careers"],
        CONTACT: ["Store Locations", "Customer Support", "FAQ", "Returns"]
    };

    const navLinks = [
        { name: 'HOME', href: '#', icon: 'bi-house' },
        { name: 'SHOP', href: '#', icon: 'bi-bag' },
        { name: 'ABOUT', href: '#', icon: 'bi-info-circle' },
        { name: 'CONTACT', href: '#', icon: 'bi-envelope' },
    ];

    const handleMouseEnter = (index) => {
        if (!touchDevice) {
            setHovered(index);
            setActiveDropdown(navLinks[index].name);
        }
    };

    const handleMouseLeave = () => {
        if (!touchDevice) {
            setHovered(null);
            setActiveDropdown(null);
        }
    };

    const handleTouchClick = (index) => {
        if (touchDevice) {
            const clickedMenu = navLinks[index].name;
            if (activeDropdown === clickedMenu) {
                setActiveDropdown(null);
                setHovered(null);
            } else {
                setActiveDropdown(clickedMenu);
                setHovered(index);
            }
        }
    };

    const handleClickOutside = (e) => {
        if (touchDevice && !e.target.closest('.dropdown')) {
            setActiveDropdown(null);
            setHovered(null);
        }
    };

    // Add event listener for click outside
    React.useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside);
        
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, []);

    const renderDropdown = (menuName) => {
        const items = menuData[menuName];
        
        if (!items) return null;
        
        return (
            <div className="dropdown-menu show">
                {items.map((item, idx) => (
                    <a key={idx} className="dropdown-item" href="#">
                        {item}
                    </a>
                ))}
            </div>
        );
    };

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm">
                <Container className="d-flex flex-column flex-lg-row align-items-center">
                    {/* Brand */}
                    <a className="navbar-brand fw-bold mb-2 mb-lg-0" href="#">
                        <i className="bi bi-shop me-2"></i>
                        CLOTHES STORE
                    </a>

                    {/* Centered Nav Links with Dropdowns */}
                    <div className="navbar-nav mx-auto d-flex flex-row gap-1 position-relative">
                        {navLinks.map((link, index) => (
                            <div 
                                key={index} 
                                className="nav-item dropdown"
                                onMouseEnter={() => handleMouseEnter(index)}
                                onMouseLeave={handleMouseLeave}
                                onClick={() => handleTouchClick(index)}
                            >
                                <a
                                    className="nav-link d-flex align-items-center"
                                    href={link.href}
                                    style={{
                                        color: hovered === index ? '#0d6efd' : '#000',
                                        transition: 'color 0.3s',
                                        fontWeight: hovered === index ? '600' : '500',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <i className={`bi ${link.icon} me-1`}></i>
                                    <span>{link.name}</span>
                                    <i className="bi bi-chevron-down ms-1 small"></i>
                                </a>
                                
                                {/* Dropdown Menu */}
                                {activeDropdown === link.name && (
                                    <div 
                                        className="position-absolute start-0 mt-2"
                                        style={{ 
                                            zIndex: 1000,
                                            left: index === 0 ? '0' : 'auto',
                                            right: index === navLinks.length - 1 ? '0' : 'auto'
                                        }}
                                        onMouseEnter={() => !touchDevice && setActiveDropdown(link.name)}
                                        onMouseLeave={touchDevice ? undefined : handleMouseLeave}
                                    >
                                        {renderDropdown(link.name)}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Right side elements - Search and Cart */}
                    <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0">
                        {/* Search Form */}
                        <form className="d-flex" onSubmit={handleSearch}>
                            <input
                                className="form-control me-2"
                                type="search"
                                placeholder="Search..."
                                aria-label="Search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button className="btn btn-outline-primary" type="submit">
                                <i className="bi bi-search"></i>
                            </button>
                        </form>

                        {/* Shopping Cart Icon */}
                        <div className="position-relative">
                            <button 
                                className="btn btn-outline-primary position-relative"
                                style={{ border: 'none' }}
                                onClick={handleCartClick}
                            >
                                <i className="bi bi-cart3 fs-4"></i>
                                {cartItemsCount > 0 && (
                                    <span 
                                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                                        style={{ fontSize: '0.6rem' }}
                                    >
                                        {cartItemsCount}
                                    </span>
                                )}
                            </button>
                        </div>

                        {/* Login and Register Buttons */}
                        <div className="d-flex gap-2">
                            <button 
                                className="btn btn-outline-primary"
                                onClick={() => console.log('Login clicked')}
                            >
                                <i className="me-1"></i>
                                Login
                            </button>
                            <button 
                                className="btn btn-primary"
                                onClick={() => console.log('Register clicked')}
                            >
                                <i className="me-1"></i>
                                Register
                            </button>
                        </div>
                    </div>
                </Container>
            </nav>

            {/* Cart Drawer */}
            <CartDrawer 
                show={showCart} 
                onHide={() => setShowCart(false)} 
                items={cartItems} 
            />
        </>
    );
}

export default Header;