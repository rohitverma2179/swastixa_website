import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../../assets/logo/blueLogo.jpg";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [navBg, setNavBg] = useState("bg-blue-500");
  const location = useLocation();

  // === Scroll hide + background change ===
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > 100) {
        setNavBg("bg-blue-500 backdrop-blur-md shadow-md");
      } else {
        setNavBg("bg-blue-500");
      }

      if (currentScroll > lastScrollY && currentScroll > 100) {
        setHidden(true); // hide
      } else {
        setHidden(false); // show
      }

      setLastScrollY(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const menuItems = ["WORK", "AWARDS", "CAREERS", "BLOG", "CONTACT"];

  // Staggered animation for menu items
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.4 },
    },
    exit: {
      opacity: 0,
      transition: { staggerChildren: 0.08, staggerDirection: -1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 80 },
    show: { opacity: 1, y: 0, transition: { ease: "easeOut", duration: 0.7 } },
    exit: { opacity: 0, y: 80, transition: { ease: "easeIn", duration: 0.5 } },
  };

  // Text hover animation
  const AnimatedText = ({ text }) => (
    <motion.span className="inline-block overflow-hidden" whileHover="hover" initial="initial">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          variants={{
            initial: { y: 0 },
            hover: {
              y: [-5, 5, 0],
              color: "#999",
              transition: { duration: 0.5, ease: "easeInOut", delay: i * 0.03 },
            },
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );

  return (
    <motion.nav
      initial={{ y: 0 }}
      animate={{ y: hidden ? "-100%" : 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className={`fixed top-0 left-0 w-full  flex justify-between items-center px-6 py-4 z-50 transition-all duration-75  ${navBg}`}
    >
      {/* Logo */}
      <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center space-x-2">
        <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
      </Link>

      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-3 rounded-lg hover:bg-gray-200 transition"
      >
        <div className="space-y-1">
          <span className="block w-5 h-0.5 bg-gray-700"></span>
          <span className="block w-5 h-0.5 bg-gray-700"></span>
          <span className="block w-5 h-0.5 bg-gray-700"></span>
        </div>
      </button>

      {/* Fullscreen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center  bg-black text-white overflow-hidden"
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(100% 0% 0% 0%)" }}
            transition={{ duration: 1.1, ease: [0.77, 0, 0.175, 1] }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 
                    1 0 111.414 1.414L11.414 10l4.293 
                    4.293a1 1 0 01-1.414 1.414L10 
                    11.414l-4.293 4.293a1 1 0 
                    01-1.414-1.414L8.586 10 4.293 
                    5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {/* Menu Links */}
            <motion.ul
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="text-center space-y-6"
            >
              {menuItems.map((item, i) => (
                <motion.li
                  key={i}
                  variants={itemVariants}
                  className="text-[30px] md:text-[40px] font-extrabold tracking-tight cursor-pointer"
                  onClick={() => setIsOpen(false)}
                >
                  <Link to={`/${item.toLowerCase()}`}>
                    <AnimatedText text={item} />
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            {/* Social Icons */}
            <motion.div
              className="flex space-x-6 mt-20"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              {["facebook-f", "instagram", "linkedin-in"].map((icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="text-white hover:text-gray-400 text-2xl"
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <i className={`fab fa-${icon}`}></i>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
