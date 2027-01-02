import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight, User, FileText, BarChart3 } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import Logout from "./Logout";
import { BASE_URL } from "@/utils/urls";
import { setCsrfToken } from "@/utils/adminCsrf";

const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPartnership, setIsPartnership] = useState(false);

  useEffect(() => {
    let active = true;
    let requestId = 0;
    let controller;

    const resetAuth = () => {
      setIsLoggedIn(false);
      setIsAdmin(false);
      setIsPartnership(false);
    };

    const checkAuth = async () => {
      const currentRequest = ++requestId;
      controller?.abort();
      const rawData = localStorage.getItem("userData") || localStorage.getItem("user");
      if (!rawData) {
        resetAuth();
        return;
      }

      const token = localStorage.getItem("token");
      controller = new AbortController();
      try {
        const response = await fetch(`${BASE_URL}/user/session`, {
          credentials: "include",
          cache: "no-store",
          signal: controller.signal,
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (!active || currentRequest !== requestId) return;
        if (response.status === 401) {
          localStorage.removeItem("userData");
          localStorage.removeItem("user");
          localStorage.removeItem("token");
          setCsrfToken(null);
          resetAuth();
          window.dispatchEvent(new Event("authChange"));
          return;
        }
        if (!response.ok) throw new Error(`Session check failed (${response.status})`);
        const { user } = await response.json();
        if (!active || currentRequest !== requestId) return;
        if (!user?.id || typeof user.role !== "string") {
          throw new Error("Session check returned an invalid user");
        }
        const role = user.role.toLowerCase();
        setIsLoggedIn(true);
        setIsAdmin(role === "admin");
        setIsPartnership(role === "partnership" || role === "partner");
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Unable to verify the current session:", error);
        }
      }
    };

    const checkWhenVisible = () => {
      if (document.visibilityState === "visible") checkAuth();
    };

    checkAuth();
    window.addEventListener("storage", checkAuth);
    window.addEventListener("authChange", checkAuth);
    window.addEventListener("focus", checkAuth);
    document.addEventListener("visibilitychange", checkWhenVisible);
    const interval = window.setInterval(checkWhenVisible, 60_000);

    return () => {
      active = false;
      requestId++;
      controller?.abort();
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("authChange", checkAuth);
      window.removeEventListener("focus", checkAuth);
      document.removeEventListener("visibilitychange", checkWhenVisible);
      window.clearInterval(interval);
    };
  }, []);

  return { isLoggedIn, isAdmin, isPartnership };
};

// Color scheme for category cards
const categoryColors = {
  "API Marketing": "from-red-500 to-red-600",
  "Design & Tech": "from-cyan-500 to-cyan-600",
  "About": "from-lime-400 to-lime-500",
  "Community": "from-white to-gray-200",
  "Open Positions": "from-yellow-400 to-yellow-500",
  "Explore": "from-orange-400 to-orange-500",
  "Marketing": "from-purple-500 to-purple-600",
  "More Channels": "from-blue-500 to-blue-600",
  "Partnership": "from-indigo-500 to-indigo-600",
};

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [isScrolled, setIsScrolled] = useState(false);
  const [isGoldTheme, setIsGoldTheme] = useState(false);
  const [visible, setVisible] = useState(true);
  const [expandedMobileCategory, setExpandedMobileCategory] = useState(null);
   const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, isAdmin, isPartnership } = useAuth();
  const [lastScrollY, setLastScrollY] = useState(0); 
  const isTeamPage = location.pathname.startsWith('/team');

  const navItems = [
    { label: "Home", href: "/" },
    {
  label: "Solutions",
  href: "/solutions",
  columns: [
    {
      title: "PDF TOOLKIT",
      items: [
        { label: "Merge PDF", href: "/pdf-tools/merge-pdf" },
        { label: "Split PDF", href: "/pdf-tools/split-pdf" },
        { label: "Compress PDF", href: "/pdf-tools/compress-pdf" },
        { label: "PDF to Images", href: "/pdf-tools/pdf-to-images" },
        { label: "Images to PDF", href: "/pdf-tools/images-to-pdf" },
        { label: "PDF to Word", href: "/pdf-tools/pdf-to-word" },
        { label: "Word to PDF", href: "/pdf-tools/word-to-pdf" },
        { label: "PDF to Text", href: "/pdf-tools/pdf-to-text" },
      ],
    },
    {
      title: "IMAGE TOOLKIT",
      items: [
        { label: "Resize Image", href: "/image-tools/resize-image" },
        { label: "Compress Image", href: "/image-tools/compress-image" },
        { label: "Convert Image Format", href: "/image-tools/convert-image-format" },
        { label: "Rotate Image", href: "/image-tools/rotate-image" },
        { label: "Grayscale Image", href: "/image-tools/grayscale-image" },
      ],
    },
  ],
},
    {
  label: "Services",
  href: "#",
  columns: [
    {
      title: "Marketing Services",
      items: [
        {
          label: "Service Packs",
          href: "/services",
        },
        {
          label: "Performance Marketing",
          href: "/performance-marketing-agency-in-kochi",
        },
        {
          label: "API Marketing",
          href: "/api-marketing-agency-in-kochi",
        },
        {
          label: "Niche Marketing",
          href: "/niche-marketing-agency-in-kochi",
        },
        {
          label: "Content Marketing",
          href: "/content-marketing-agency-in-kochi",
        },
        {
          label: "AdTech Marketing",
          href: "/adtech-marketing-agency-in-kochi",
        },
      ],
    },

    {
      title: "Advertising Services",
      items: [
        {
          label: "Google Ads Management",
          href: "https://admanager.google.com/home",
        },
        {
          label: "Meta Ads Management",
          href: "https://www.facebook.com/business/tools/ads-manager",
        },
        {
          label: "LinkedIn Ads",
          href: "https://business.linkedin.com/advertise/ads-i",
        },
        {
          label: "YouTube Advertising",
          href: "https://business.google.com/in/ad-solutions/youtube-ads",
        },
        {
          label: "Amazon Ads",
          href: "https://advertising.amazon.com",
        },
        {
          label: "Programmatic Advertising",
          href: "https://advertising.amazon.com/blog/programmatic-advertising",
        },
      ],
    },

    {
      title: "Development & Analytics",
      items: [
        {
          label: "Web Development",
          href: "/web-development-agency-in-kochi",
        },
        {
          label: "Marketing Automation",
          href: "/",
        },
        {
          label: "Conversion Rate Optimization (CRO)",
          href: "/",
        },
        {
          label: "Landing Page Optimization",
          href: "/",
        },
        {
          label: "Analytics & Reporting",
          href: "/",
        },
      ],
    },

    {
      title: "Platforms We Work With",
      items: [
        { label: "Google Marketing Platform", href: "#" },
        { label: "Meta Business Manager", href: "#" },
        { label: "Google Ads MCC", href: "#" },
        { label: "DV360", href: "#" },
        { label: "Amazon DSP", href: "#" },
        { label: "The Trade Desk", href: "#" },
        { label: "StackAdapt", href: "#" },
        { label: "Google Analytics 4 (GA4)", href: "#" },
        { label: "Google Tag Manager", href: "#" },
        { label: "Microsoft Clarity", href: "#" },
      ],
    },

    {
      title: "Streaming & OTT Advertising",
      items: [
        { label: "JioHotstar Ads", href: "#" },
        { label: "Netflix Ads", href: "#" },
        { label: "Amazon Prime Video Ads", href: "#" },
        { label: "Sony LIV Ads", href: "#" },
        { label: "ZEE5 Ads", href: "#" },
        { label: "Spotify Advertising", href: "#" },
        { label: "Apple Podcasts Sponsorships", href: "#" },
        { label: "Gaana Ads", href: "#" },
        { label: "JioSaavn Ads", href: "#" },
      ],
    },

    {
      title: "Retail & Commerce Media",
      items: [
        { label: "Amazon Ads", href: "#" },
        { label: "Flipkart Ads", href: "#" },
        { label: "Myntra Ads", href: "#" },
        { label: "Blinkit Ads", href: "#" },
        { label: "Zepto Ads", href: "#" },
        { label: "Swiggy Ads", href: "#" },
        { label: "Zomato Ads", href: "#" },
      ],
    },
  ],
},
    {
      label: "About Us", href: "/about"
    },
    {
      label: "Careers",
      href: "/careers",
      columns: [
        {
          title: "Open Positions",
          items: [
            {
              label: "Content Copywriter",
              href: "/careers/content-copywriter",
            },
            {
              label: "Front Desk Manager",
              href: "/careers/front-desk-manager",
            },
            {
              label: "Digital Marketing Expert",
              href: "/careers/digital-marketing-expert",
            },
            { label: "Video Editor", href: "/careers/video-editor" },
            { label: "Web Developer", href: "#" },
          ],
        },
        {
          title: "",
          items: [
            {
              label: "Client Success Manager",
              href: "/careers/client-success-manager",
            },
            {
              label: "Business Development",
              href: "/careers/business-development-manager",
            },
            {
              label: "Office Operations",
              href: "/careers/office-operations-manager",
            },
          ],
        },
        {
          title: "Explore",
          items: [{ label: "All Careers", href: "/careers" }],
        },
      ],
    },
    { label: "Team", href: "/team" },
    { label: "Blogs", href: "/blog" },
    {
      label: "Partnership",
      href: "/partners",
    },
    // { label: "Enquiry", href: "/enquiry-form" },
    { label: "Work Architect", href: "/work-architect" },
    { label: "Support", href: "/contact" },
    // { label: "FIFA 2026", href: "/fifa-world-cup", live: true },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if scrolled enough to change state
      setIsScrolled(currentScrollY > 10);
      
      // Check if gold theme should be active (scrolled less than viewport height on Homepage)
      const isHome = location.pathname === "/" || location.pathname === "/home";
      const threshold = window.innerHeight - 80;
      setIsGoldTheme(isHome && currentScrollY < threshold);
      
      // Show/Hide logic
      if (currentScrollY <= 10) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past threshold - hide unless dropdown is open
        if (!activeDropdown && !mobileMenuOpen) {
          setVisible(false);
        }
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up - show
        setVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    // Initialize state on mount/location change
    const isHome = location.pathname === "/" || location.pathname === "/home";
    const threshold = window.innerHeight - 80;
    setIsGoldTheme(isHome && window.scrollY < threshold);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, activeDropdown, mobileMenuOpen, location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (href) => {
    if (!href || href === "#") return;
    if (href.startsWith("http://") || href.startsWith("https://")) {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      navigate(href);
    }
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setExpandedMobileCategory(null);
  };

  return (
    <>
      <motion.nav
        onMouseLeave={() => setActiveDropdown(null)}
        initial={{ y: 0 }}
        animate={{ y: visible ? 0 : -72 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-[1000] border-b backdrop-blur-xl transition-all duration-500 ${
          isGoldTheme 
            ? "border-[#ECD292]/10 bg-[#0B0B0D]/85 shadow-[0_8px_24px_rgba(0,0,0,0.16)]" 
            : "border-white/10 bg-[#161617]/90 shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
        }`}
      >
        {/* Moving golden border at the bottom (thin) */}
        <AnimatePresence>
          {isGoldTheme && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: 1,
                backgroundPosition: ["0% 50%", "200% 50%"]
              }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.35 },
                backgroundPosition: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }
              }}
              className="absolute bottom-0 left-0 right-0 h-[1.2px] z-20 pointer-events-none"
              style={{
                backgroundImage: "linear-gradient(90deg, #b77b27, #f5e8c1, #ffd700, #b77b27)",
                backgroundSize: "200% auto"
              }}
            />
          )}
        </AnimatePresence>
        {/* Top Bar */}
        <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center px-4 sm:px-6">
          {/* Desktop Nav - centered with logo */}
          <div className="hidden md:flex items-center justify-center flex-1 min-w-0">
            <a
              style={{ fontFamily: "MyFont, sans-serif" }}
              href="/"
              className="mr-6 shrink-0 text-[17px] font-bold tracking-tight text-white lg:mr-10"
            >
              <img src="/assets/logo.webp" className="h-7 w-40" alt="SocialBureau"/>
            </a>
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative shrink-0"
                onMouseEnter={() =>
                  item.columns && setActiveDropdown(item.label)
                }
              >
                <motion.button
                  onClick={() => handleNavClick(item.href || "#")}
                  className="relative h-6 cursor-pointer overflow-hidden whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium tracking-normal antialiased transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  whileHover="hover"
                  initial="rest"
                >
                  <motion.span
                    className={`block flex items-center gap-1.5 ${
                      isTeamPage && item.label === 'Team' 
                        ? 'text-brand-pink font-bold' 
                        : isGoldTheme 
                        ? 'text-[#ecd292]/90 font-medium tracking-wide' 
                        : 'text-white/90'
                    }`}
                    variants={{ rest: { y: 0 }, hover: { y: -24 } }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {item.label}
                    {item.live && (
                      <span className="relative flex h-1.5 w-1.5 -mt-1.5">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" style={{ animation: "ping 1s cubic-bezier(0,0,0.2,1) infinite" }} />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
                      </span>
                    )}
                  </motion.span>

                  {/* Hover Text - appears from bottom */}
                  <motion.span
                    className={`block absolute top-6 ${
                      isGoldTheme 
                        ? 'text-[#ffd700] drop-shadow-[0_0_6px_rgba(255,215,0,0.65)] font-bold tracking-wide' 
                        : 'text-white'
                    }`}
                    variants={{
                      rest: { y: 0 },
                      hover: { y: -24 },
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {item.label}
                  </motion.span>
                </motion.button>
              </div>
            ))}
          </div>

          {/* Far-right desktop actions - dropdown menu or simple login */}
           <div className="hidden md:flex items-center shrink-0 pl-3 relative">
            {isTeamPage ? (
              <button
                onClick={() => handleNavClick("/contact")}
                className="bg-brand-pink text-white px-5 py-2 rounded-full text-[11px] font-black tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,51,88,0.3)] cursor-pointer"
              >
                WORK WITH US
              </button>
            ) : isLoggedIn ? (
              <div className="relative">
                <button
                  onMouseEnter={() => setActiveDropdown("userMenu")}
                  className={`flex items-center gap-1.5 text-[11px] font-semibold transition-all px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 cursor-pointer ${
                    isGoldTheme 
                      ? 'text-[#ecd292] hover:text-[#ffd700] hover:bg-white/5' 
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <User size={13} />
                  <span>Profile</span>
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {activeDropdown === "userMenu" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-full z-50 mt-2 min-w-[180px] overflow-hidden rounded-xl border border-white/10 bg-[#202023]/95 shadow-[0_16px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl"
                      onMouseEnter={() => setActiveDropdown("userMenu")}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <div className="flex flex-col">
                        <button
                          onClick={() => {
                            handleNavClick("/client/campaigns");
                            setActiveDropdown(null);
                          }}
                          className="text-[13px] font-medium text-[#f5f5f7]/80 hover:text-white hover:bg-white/10 px-4 py-3 text-left transition-colors flex items-center gap-2"
                        >
                          <BarChart3 size={14} />
                          My YouTube Campaigns
                        </button>
                      
                        {/* <button
                          onClick={() => {
                            handleNavClick("/blog/dashboard");
                            setActiveDropdown(null);
                          }}
                          className="text-[13px] font-medium text-red-500 hover:text-white hover:bg-red-600 px-4 py-3 text-left transition-colors flex items-center gap-2"
                        >
                          <BarChart3 size={14} />
                          Manage Blogs
                        </button> */}
                        {isAdmin && (
                          <button
                            onClick={() => {
                              handleNavClick("/admin");
                              setActiveDropdown(null);
                            }}
                            className="text-[13px] font-medium text-red-500 hover:text-white hover:bg-red-600 px-4 py-3 text-left transition-colors flex items-center gap-2"
                          >
                            <BarChart3 size={14} />
                            Admin Panel
                          </button>
                        )}
                        {isAdmin && (
                          <button
                            onClick={() => {
                              handleNavClick("/admin/applications");
                              setActiveDropdown(null);
                            }}
                            className="text-[13px] font-medium text-red-500 hover:text-white hover:bg-red-600 px-4 py-3 text-left transition-colors flex items-center gap-2"
                          >
                            <BarChart3 size={14} />
                            Manage Applications
                          </button>
                        )}
                        {isAdmin && (
                          <button
                            onClick={() => {
                              handleNavClick("/admin/youtube-campaigns");
                              setActiveDropdown(null);
                            }}
                            className="text-[13px] font-medium text-red-500 hover:text-white hover:bg-red-600 px-4 py-3 text-left transition-colors flex items-center gap-2"
                          >
                            <BarChart3 size={14} />
                            Manage YouTube Campaigns
                          </button>
                        )}
                        <div className="h-px bg-white/10" />
                        <button
                          onClick={() => {
                            handleNavClick("/blog/submit");
                            setActiveDropdown(null);
                          }}
                          className="text-[13px] font-medium text-[#f5f5f7]/80 hover:text-white hover:bg-white/10 px-4 py-3 text-left transition-colors flex items-center gap-2"
                        >
                          <FileText size={14} />
                          Write a Blog
                        </button>


                        {/* <button
                          onClick={() => {
                            handleNavClick("/leaderboard");
                            setActiveDropdown(null);
                          }}
                          className="text-[13px] font-medium text-[#f5f5f7]/80 hover:text-white hover:bg-white/10 px-4 py-3 text-left transition-colors flex items-center gap-2"
                        >
                          <Trophy size={14} />
                          Leaderboard
                        </button> */}
                        <div className="h-px bg-white/10" />

                        <button
                          onClick={() => {
                            handleNavClick("/profile");
                            setActiveDropdown(null);
                          }}
                          className="text-[13px] font-medium text-[#f5f5f7]/80 hover:text-white hover:bg-white/10 px-4 py-3 text-left transition-colors flex items-center gap-2"
                        >
                          <User size={14} />
                          Profile
                        </button>
                        <button
                          onClick={() => {
                            handleNavClick("/my-subscription");
                            setActiveDropdown(null);
                          }}
                          className="text-[13px] font-medium text-[#f5f5f7]/80 hover:text-white hover:bg-white/10 px-4 py-3 text-left transition-colors flex items-center gap-2"
                        >
                          <User size={14} />
                          My subscriptions
                        </button>
                        <div className="h-px bg-white/10" />
                        <div className="px-4 py-3">
                          <Logout />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick("/login")}
                className={`flex items-center gap-1.5 text-[11px] font-semibold transition-all px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 cursor-pointer ${
                  isGoldTheme 
                    ? 'text-[#ecd292] hover:text-[#ffd700] hover:bg-white/5' 
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <User size={13} />
                <span>Login</span>
              </button>
            )}
          </div>

          {/* Mobile Logo */}
          <a
            style={{ fontFamily: "MyFont, sans-serif" }}
            href="/"
            className="md:hidden text-white text-[17px] font-bold tracking-tight shrink-0"
          >
            <img src="/assets/logo.webp" className="h-7 w-40" alt="SocialBureau" />
          </a>

          {/* Mobile Toggle */}
          <button
            className={`ml-auto rounded-lg p-2 transition-colors duration-300 hover:bg-white/10 md:hidden ${
              isGoldTheme ? 'text-[#ffd700]' : 'text-white'
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mega Dropdown - New Card Design */}
        <AnimatePresence>
          {activeDropdown && activeDropdown !== "userMenu" && (
            <motion.div
              key="dropdown"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="hidden border-t border-white/10 bg-[#111113]/95 shadow-[0_20px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl md:block"
            >
              <div className="mx-auto max-w-7xl px-8 py-12">
                {/* Section Title */}
                <div className="mb-10">
                  <h3 className="text-xl font-bold text-white tracking-widest uppercase">
                    {activeDropdown === "Services"
                      ? "API MARKETING"
                      : activeDropdown === "Company"
                        ? "COMPANY"
                        : activeDropdown === "Careers"
                          ? "CAREERS"
                          : activeDropdown === "Partnership"
                            ? "PARTNERSHIP"
                            : activeDropdown}
                  </h3>
                </div>

                {/* Cards Grid - 5 columns */}
                <div className="grid grid-cols-5 gap-8">
                  {navItems
                    .find((i) => i.label === activeDropdown)
                    ?.columns?.map((col, idx) => {
                      const colorClass = categoryColors[col.title] || "from-gray-500 to-gray-600";
                      return (
                        <div key={idx} className="flex flex-col">
                          {/* Colored Bar - 3px thick */}
                          <div
                            className={`w-12 h-1 bg-gradient-to-r ${colorClass} mb-6`}
                          />

                          {/* Column Header */}
                          <h4 className="text-white font-bold text-[16px] tracking-widest uppercase mb-6 text-[#f5f5f7]">
                            {col.title}
                          </h4>

                          {/* Items List */}
                          <div className="flex flex-col gap-4">
                            {col.items.map((subitem) => (
                              <button
                                key={subitem.label}
                                onClick={() => handleNavClick(subitem.href)}
                                className="relative text-left group/item"
                              >
                                <motion.div
                                  className="relative inline-block"
                                  whileHover="hover"
                                  initial="rest"
                                >
                                  {/* Text */}
                                  <motion.span
                                    className="block text-[16px] text-[#f5f5f7]/80 font-normal group-hover/item:text-white transition-colors"
                                    variants={{
                                      rest: { color: "rgba(255, 255, 255, 0.82)" },
                                      hover: { color: "rgba(255, 178, 211, 1)" },
                                    }}
                                    transition={{ duration: 0.2 }}
                                  >
                                    {subitem.label}
                                  </motion.span>

                                  {/* Underline - animates from left to right */}
                                  <motion.div
                                    className="absolute bottom-0 left-0 h-0.5 bg-white"
                                    variants={{
                                      rest: { width: "0%", opacity: 0 },
                                      hover: { width: "100%", opacity: 1 },
                                    }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                  />
                                </motion.div>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#111113]/95 px-6 pb-8 pt-16 backdrop-blur-xl md:hidden"
          >
            <button
              className="absolute top-4 right-4 text-white p-2"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
            <div className="flex flex-col gap-2 mt-4">
              {navItems.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => {
                        if (item.columns) {
                          setExpandedMobileCategory(
                            expandedMobileCategory === item.label
                              ? null
                              : item.label,
                          );
                        } else {
                          handleNavClick(item.href);
                        }
                      }}
                      className="w-full flex items-center justify-between text-[28px] font-semibold text-[#f5f5f7] active:text-[#0066cc] text-left transition-colors duration-200"
                    >
                      {item.label}
                    </button>
                    {item.columns && (
                      <ChevronRight
                        size={20}
                        className={`text-white/40 transition-transform duration-200 ${expandedMobileCategory === item.label
                          ? "rotate-90"
                          : ""
                          }`}
                      />
                    )}
                  </div>

                  <AnimatePresence>
                    {item.columns && expandedMobileCategory === item.label && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 ml-2 flex flex-col gap-4">
                          {item.columns.map((col, idx) => (
                            <div key={idx}>
                              <p className="text-[11px] font-semibold text-[#f5f5f7]/40 uppercase tracking-widest mb-2">
                                {col.title}
                              </p>
                              <div className="flex flex-col gap-2">
                                {col.items.map((subitem) => (
                                  <button
                                    key={subitem.label}
                                    onClick={() => handleNavClick(subitem.href)}
                                    className="text-[16px] font-medium text-[#f5f5f7]/80 hover:text-[#0066cc] text-left transition-colors"
                                  >
                                    {subitem.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* Mobile bottom actions */}
              <div className="mt-6 pt-6 border-t border-white/10 flex flex-col gap-3">
                {isLoggedIn && (
                  <>
                    {isAdmin && (
                      <button
                        onClick={() => handleNavClick("/admin")}
                        className="flex items-center gap-2 text-[22px] font-semibold text-brand-pink active:text-white text-left transition-colors"
                      >
                        <BarChart3 size={20} />
                        Admin Panel
                      </button>
                    )}
                    {/* {(isEmployee || isAdmin || isPartnership) && (
                      <button
                        onClick={() => handleNavClick("/team/dashboard")}
                        className="flex items-center gap-2 text-[22px] font-semibold text-brand-pink active:text-white text-left transition-colors"
                      >
                        <BarChart3 size={20} />
                        Team Dashboard
                      </button>
                    )} */}
                    {(isAdmin || isPartnership) && (
                      <>
                        <button
                          onClick={() => handleNavClick("/blog/submit")}
                          className="flex items-center gap-2 text-[22px] font-semibold text-[#f5f5f7] active:text-[#ff0000] text-left transition-colors"
                        >
                          <FileText size={20} />
                          Write a Blog
                        </button>

                      </>
                    )}
                    {/* <button
                      onClick={() => handleNavClick("/leaderboard")}
                      className="flex items-center gap-2 text-[22px] font-semibold text-[#f5f5f7] active:text-[#ff0000] text-left transition-colors"
                    >
                      <Trophy size={20} />
                      Leaderboard
                    </button> */}
                    <Logout />
                  </>
                )}
                <button
                  onClick={() =>
                    handleNavClick(isLoggedIn ? "/profile" : "/login")
                  }
                  className="flex items-center gap-2 text-[22px] font-semibold text-[#ff0000] text-left transition-colors"
                >
                  <User size={20} />
                  {isLoggedIn ? "Profile" : "Login"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-12" />
    </>
  );
}
