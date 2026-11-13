import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logoImg from '../assets/img/Dentis_Tree_Namee.png';
import logo from '../assets/img/Dentis_Tree_logoo.png';
import Topbar from './Topbar';

const Navbar = ({ formRef, isSticky: propIsSticky }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [navHeight, setNavHeight] = useState(74);

  const navRef = useRef(null);
  const topbarRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const effectiveIsSticky = propIsSticky !== undefined ? propIsSticky : isSticky;

  // Measure actual navbar height dynamically to prevent any layout shift (CLS = 0)
  useEffect(() => {
    const updateNavHeight = () => {
      if (navRef.current) {
        setNavHeight(navRef.current.offsetHeight);
      }
    };

    updateNavHeight();
    window.addEventListener('resize', updateNavHeight);
    return () => window.removeEventListener('resize', updateNavHeight);
  }, []);

  // Detect when Topbar has scrolled off screen, locking navbar cleanly
  useEffect(() => {
    if (propIsSticky !== undefined) return;

    const handleScroll = () => {
      const topbarEl = topbarRef.current;
      const topbarH = topbarEl ? topbarEl.offsetHeight : 0;
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || window.scrollY || 0;
      setIsSticky(scrollY > (topbarH > 0 ? topbarH : 10));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('scroll', handleScroll);
    };
  }, [propIsSticky]);

  // Close mobile menu on outside click or Escape key press
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isOpen && navRef.current && !navRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Auto-close mobile menu when resizing up to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 992 && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handleAppointmentClick = (e) => {
    if (e) e.preventDefault();
    closeMenu();

    if (formRef && formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth' });
    } else if (location.pathname === '/') {
      const el = document.getElementById('appointment-form') || document.querySelector('.appointment-form-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/book-appointment');
      }
    } else {
      navigate('/book-appointment');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <>
      {/* Topbar scrolls away naturally */}
      <div ref={topbarRef}>
        <Topbar />
      </div>

      {/* Dynamic spacer matches exact navbar height to prevent any jump */}
      {effectiveIsSticky && (
        <div style={{ height: `${navHeight}px` }} aria-hidden="true" />
      )}

      {/* Backdrop overlay for mobile menu */}
      <div
        className={`navbar-backdrop ${isOpen ? 'show' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <nav
        ref={navRef}
        className={`dentistree-navbar ${effectiveIsSticky ? 'is-sticky' : ''}`}
        aria-label="Main Navigation"
      >
        <div className="navbar-container">

          {/* Logo Section — scales smoothly across every screen */}
          <Link
            to="/"
            onClick={closeMenu}
            className="navbar-brand-link"
            aria-label="DentisTree Clinic Home"
          >
            <img
              alt="DentisTree logo"
              src={logo}
              className="brand-logo-icon"
              width="72"
              height="69"
            />
            <img
              alt="DentisTree"
              src={logoImg}
              className="brand-logo-name"
              width="160"
              height="35"
            />
          </Link>

          {/* Animated Hamburger Button */}
          <button
            className={`custom-toggler ${isOpen ? 'open' : ''}`}
            type="button"
            onClick={toggleMenu}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="navbarCollapseMenu"
          >
            <span className="toggler-bar bar-1"></span>
            <span className="toggler-bar bar-2"></span>
            <span className="toggler-bar bar-3"></span>
          </button>

          {/* Navigation Menu (Collapsible on mobile, inline on desktop) */}
          <div
            className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}
            id="navbarCollapseMenu"
          >
            <div className="navbar-right-group">

              {/* Navigation Links */}
              <ul className="navbar-nav-custom">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <li key={link.path} className="nav-item">
                      <Link
                        to={link.path}
                        className={`custom-link-item ${isActive ? 'active' : ''}`}
                        onClick={closeMenu}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <span>{link.name}</span>
                        <i className="bi bi-chevron-right d-lg-none" aria-hidden="true"></i>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Action Buttons */}
              <div className="navbar-btn-group">
                <a
                  href="https://www.google.com/maps?q=30.675154,73.0815546"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-find-us"
                  onClick={closeMenu}
                  aria-label="Find DentisTree clinic on Google Maps"
                >
                  <i className="bi bi-geo-alt-fill" aria-hidden="true"></i>
                  <span>Find Us</span>
                </a>
                <button
                  className="btn-modern-appointment"
                  type="button"
                  aria-label="Book a dental appointment"
                  onClick={handleAppointmentClick}
                >
                  Book Appointment
                </button>
              </div>

            </div>
          </div>

        </div>
      </nav>

      {/* ── Fully Responsive Styles Across Every Single Pixel ── */}
      <style>{`
        /* ── Base Navbar Shell ── */
        .dentistree-navbar {
          position: sticky;
          top: 0;
          left: 0;
          right: 0;
          width: 100%;
          z-index: 1050;
          background-color: #ffffff;
          padding: 8px 0;
          transition: background-color 0.2s ease, box-shadow 0.2s ease, padding 0.2s ease;
        }

        .dentistree-navbar.is-sticky {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          width: 100% !important;
          z-index: 1050 !important;
          box-shadow: 0 4px 20px rgba(0, 51, 102, 0.12) !important;
          padding: 6px 0 !important;
          background-color: #ffffff !important;
        }

        /* ── Inner Flex Container ── */
        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          margin: 0 auto;
          box-sizing: border-box;
          padding-left: 14px;
          padding-right: 14px;
        }

        /* ── Brand Logo Link & Images ── */
        .navbar-brand-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          text-decoration: none;
          flex-shrink: 0;
          user-select: none;
        }

        .brand-logo-icon {
          height: auto;
          display: block;
          transition: width 0.2s ease;
        }

        .brand-logo-name {
          height: auto;
          display: block;
          margin-top: 2px;
          transition: width 0.2s ease;
        }

        /* ── Animated Hamburger Toggler ── */
        .custom-toggler {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          width: 40px;
          height: 40px;
          padding: 7px;
          border: 1.5px solid rgba(0, 51, 102, 0.18);
          border-radius: 8px;
          background: #ffffff;
          cursor: pointer;
          transition: all 0.25s ease;
          flex-shrink: 0;
        }

        .custom-toggler:hover,
        .custom-toggler:focus-visible {
          background-color: rgba(0, 51, 102, 0.05);
          border-color: #003366;
          outline: none;
          box-shadow: 0 0 0 3px rgba(0, 51, 102, 0.12);
        }

        .toggler-bar {
          display: block;
          width: 20px;
          height: 2px;
          background-color: #003366;
          border-radius: 2px;
          transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease;
          transform-origin: center;
        }

        .custom-toggler.open .bar-1 {
          transform: translateY(7px) rotate(45deg);
        }

        .custom-toggler.open .bar-2 {
          opacity: 0;
          transform: scaleX(0);
        }

        .custom-toggler.open .bar-3 {
          transform: translateY(-7px) rotate(-45deg);
        }

        /* ── Backdrop Overlay (Mobile) ── */
        .navbar-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(10, 25, 47, 0.35);
          backdrop-filter: blur(2px);
          -webkit-backdrop-filter: blur(2px);
          z-index: 999;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.25s ease, visibility 0.25s ease;
        }

        .navbar-backdrop.show {
          opacity: 1;
          visibility: visible;
        }

        /* ── Buttons (Common Styles) ── */
        .btn-find-us {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          background-color: #003366;
          color: #ffffff !important;
          border: none;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          white-space: nowrap;
          line-height: 1.2;
          transition: all 0.25s ease;
          cursor: pointer;
        }

        .btn-find-us:hover {
          background-color: #00509d;
          color: #ffffff !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 80, 157, 0.3);
        }

        .btn-modern-appointment {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #003366;
          color: #ffffff !important;
          border: none;
          border-radius: 50px;
          font-weight: 600;
          white-space: nowrap;
          line-height: 1.2;
          transition: all 0.25s ease;
          cursor: pointer;
          box-shadow: 0 3px 12px rgba(0, 51, 102, 0.18);
        }

        .btn-modern-appointment:hover {
          background-color: #00509d;
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(0, 51, 102, 0.28);
        }

        /* ── Responsive Logo Scaling Across All Devices ── */
        @media (min-width: 1200px) {
          .brand-logo-icon { width: 72px; }
          .brand-logo-name { width: 155px; }
        }

        @media (min-width: 992px) and (max-width: 1199.98px) {
          .brand-logo-icon { width: 62px; }
          .brand-logo-name { width: 132px; }
        }

        @media (min-width: 768px) and (max-width: 991.98px) {
          .brand-logo-icon { width: 62px; }
          .brand-logo-name { width: 135px; }
        }

        @media (min-width: 480px) and (max-width: 767.98px) {
          .brand-logo-icon { width: 54px; }
          .brand-logo-name { width: 122px; }
        }

        @media (min-width: 360px) and (max-width: 479.98px) {
          .brand-logo-icon { width: 48px; }
          .brand-logo-name { width: 112px; }
        }

        @media (max-width: 359.98px) {
          .brand-logo-icon { width: 42px; }
          .brand-logo-name { width: 95px; }
        }

        @media (max-width: 299.98px) {
          .brand-logo-icon { width: 38px; }
          .brand-logo-name { display: none; }
        }

        /* ═════════════════════════════════════════════════
           DESKTOP STYLING (>= 992px)
           Engineered so everything fits with zero overflow
           ═════════════════════════════════════════════════ */
        @media (min-width: 992px) {
          .custom-toggler {
            display: none !important;
          }

          .navbar-backdrop {
            display: none !important;
          }

          .collapse.navbar-collapse {
            display: flex !important;
            align-items: center;
            justify-content: flex-end;
            flex-grow: 1;
            position: static;
            padding: 0;
            background: transparent;
            box-shadow: none;
            border: none;
            visibility: visible !important;
            opacity: 1 !important;
            transform: none !important;
            pointer-events: auto !important;
            max-height: none !important;
            overflow: visible !important;
          }

          .navbar-right-group {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            margin-left: auto;
          }

          .navbar-nav-custom {
            display: flex;
            flex-direction: row;
            align-items: center;
            padding: 0;
            margin: 0 !important;
            list-style: none;
          }

          .nav-item {
            list-style: none;
          }

          .custom-link-item {
            position: relative;
            color: #1a2530 !important;
            font-weight: 600 !important;
            text-decoration: none;
            border-radius: 6px;
            transition: all 0.2s ease;
            white-space: nowrap;
            display: inline-flex;
            align-items: center;
          }

          .custom-link-item:hover {
            color: #003366 !important;
            background-color: rgba(0, 51, 102, 0.04);
          }

          .custom-link-item.active {
            color: #003366 !important;
            font-weight: 700 !important;
          }

          .custom-link-item.active::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 10px;
            right: 10px;
            height: 2px;
            background-color: #003366;
            border-radius: 2px;
          }

          .navbar-btn-group {
            display: flex;
            align-items: center;
            flex-shrink: 0;
          }

          .btn-find-us {
            animation: findUsPulseDesktop 2.2s infinite;
          }

          @keyframes findUsPulseDesktop {
            0% {
              box-shadow: 0 0 0 0 rgba(0, 51, 102, 0.8);
              transform: scale(1);
            }
            50% {
              box-shadow: 0 0 0 7px rgba(0, 80, 157, 0);
              transform: scale(1.03);
            }
            100% {
              box-shadow: 0 0 0 0 rgba(0, 51, 102, 0);
              transform: scale(1);
            }
          }
        }

        /* ── Specific Desktop Breakpoint Tuning ── */
        /* 992px to 1199.98px: Compact desktop to guarantee perfect 1-line fit */
        @media (min-width: 992px) and (max-width: 1199.98px) {
          .navbar-container {
            padding-left: 18px;
            padding-right: 18px;
          }

          .navbar-right-group {
            gap: 10px;
          }

          .navbar-nav-custom {
            gap: 2px;
          }

          .custom-link-item {
            font-size: 0.85rem !important;
            padding: 6px 9px !important;
          }

          .navbar-btn-group {
            gap: 8px;
          }

          .btn-find-us {
            padding: 7px 13px;
            font-size: 0.78rem;
          }

          .btn-modern-appointment {
            padding: 8px 15px;
            font-size: 0.8rem;
          }
        }

        /* 1200px to 1399.98px: Standard desktop */
        @media (min-width: 1200px) and (max-width: 1399.98px) {
          .navbar-container {
            padding-left: 32px;
            padding-right: 32px;
          }

          .navbar-right-group {
            gap: 16px;
          }

          .navbar-nav-custom {
            gap: 6px;
          }

          .custom-link-item {
            font-size: 0.92rem !important;
            padding: 8px 13px !important;
          }

          .navbar-btn-group {
            gap: 10px;
          }

          .btn-find-us {
            padding: 9px 18px;
            font-size: 0.84rem;
          }

          .btn-modern-appointment {
            padding: 10px 22px;
            font-size: 0.88rem;
          }
        }

        /* >= 1400px: Large & Ultrawide displays */
        @media (min-width: 1400px) {
          .navbar-container {
            max-width: 1380px;
            padding-left: 40px;
            padding-right: 40px;
          }

          .navbar-right-group {
            gap: 22px;
          }

          .navbar-nav-custom {
            gap: 10px;
          }

          .custom-link-item {
            font-size: 0.94rem !important;
            padding: 8px 16px !important;
          }

          .navbar-btn-group {
            gap: 12px;
          }

          .btn-find-us {
            padding: 10px 20px;
            font-size: 0.86rem;
          }

          .btn-modern-appointment {
            padding: 11px 26px;
            font-size: 0.9rem;
          }
        }

        /* ═════════════════════════════════════════════════
           MOBILE & TABLET STYLING (< 992px)
           Flawless responsive dropdown panel with touch targets
           ═════════════════════════════════════════════════ */
        @media (max-width: 991.98px) {
          .custom-toggler {
            display: flex;
          }

          .navbar-container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .collapse.navbar-collapse {
            display: block;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background-color: #ffffff;
            box-shadow: 0 15px 35px rgba(0, 51, 102, 0.14);
            border-top: 2px solid #003366;
            border-bottom: 1px solid #e2e8f0;
            padding: 16px 20px 22px;
            z-index: 1001;

            /* Handles portrait phones, landscape phones, and short screens */
            max-height: calc(100vh - 100%);
            max-height: calc(100dvh - 70px);
            overflow-y: auto;
            -webkit-overflow-scrolling: touch;

            /* Smooth animated expand/collapse */
            opacity: 0;
            visibility: hidden;
            transform: translateY(-8px);
            transition: opacity 0.24s ease, transform 0.24s ease, visibility 0.24s;
            pointer-events: none;
          }

          .collapse.navbar-collapse.show {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
            pointer-events: auto;
          }

          .navbar-right-group {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            width: 100%;
            gap: 16px;
          }

          .navbar-nav-custom {
            display: flex;
            flex-direction: column;
            width: 100%;
            padding: 0;
            margin: 0 !important;
            list-style: none;
          }

          .nav-item {
            width: 100%;
            list-style: none;
          }

          .custom-link-item {
            display: flex !important;
            align-items: center;
            justify-content: space-between;
            width: 100% !important;
            padding: 13px 12px !important;
            color: #1a2530 !important;
            font-size: 0.98rem !important;
            font-weight: 600 !important;
            text-decoration: none;
            border-bottom: 1px solid #f1f5f9;
            border-radius: 6px;
            transition: all 0.2s ease;
          }

          .custom-link-item:hover {
            color: #003366 !important;
            background-color: rgba(0, 51, 102, 0.04) !important;
            padding-left: 16px !important;
          }

          .custom-link-item.active {
            color: #003366 !important;
            font-weight: 700 !important;
            background-color: rgba(0, 51, 102, 0.05) !important;
            border-left: 3px solid #003366;
            padding-left: 14px !important;
          }

          .custom-link-item i {
            font-size: 0.85rem;
            color: #94a3b8;
            transition: transform 0.2s ease, color 0.2s ease;
          }

          .custom-link-item:hover i,
          .custom-link-item.active i {
            color: #003366;
            transform: translateX(3px);
          }

          .navbar-btn-group {
            display: flex;
            flex-direction: column;
            width: 100%;
            gap: 10px;
            padding-top: 4px;
          }

          .btn-find-us,
          .btn-modern-appointment {
            width: 100% !important;
            height: 44px;
            font-size: 0.92rem;
            padding: 0 20px;
            box-sizing: border-box;
          }

          /* Subtle pulse box-shadow on mobile without width scale */
          .btn-find-us {
            animation: findUsPulseMobile 2s infinite;
          }

          @keyframes findUsPulseMobile {
            0% {
              box-shadow: 0 0 0 0 rgba(0, 51, 102, 0.7);
            }
            50% {
              box-shadow: 0 0 0 6px rgba(0, 80, 157, 0);
            }
            100% {
              box-shadow: 0 0 0 0 rgba(0, 51, 102, 0);
            }
          }
        }

        /* Tablet (576px - 991.98px): Buttons sit side-by-side in dropdown */
        @media (min-width: 576px) and (max-width: 991.98px) {
          .navbar-container {
            padding-left: 24px;
            padding-right: 24px;
          }

          .navbar-btn-group {
            flex-direction: row;
          }

          .btn-find-us,
          .btn-modern-appointment {
            flex: 1;
            height: 44px;
          }
        }

        /* Extra-Small / Narrow Phones (<= 360px) */
        @media (max-width: 359.98px) {
          .navbar-container {
            padding-left: 10px;
            padding-right: 10px;
          }

          .custom-toggler {
            width: 36px;
            height: 36px;
            padding: 6px;
          }

          .toggler-bar {
            width: 18px;
          }

          .custom-toggler.open .bar-1 {
            transform: translateY(6px) rotate(45deg);
          }

          .custom-toggler.open .bar-3 {
            transform: translateY(-6px) rotate(-45deg);
          }

          .collapse.navbar-collapse {
            padding: 12px 14px 18px;
          }

          .custom-link-item {
            font-size: 0.9rem !important;
            padding: 11px 8px !important;
          }

          .btn-find-us,
          .btn-modern-appointment {
            height: 42px;
            font-size: 0.86rem;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
