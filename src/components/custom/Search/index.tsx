"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SearchInput from "./SearchInput";

export default function SearchComponent() {
    const [showInput, setShowInput] = useState(false);

    return (
        <div className="relative flex items-center">
            {/* Ikon Search ↔ X */}
            <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#222831"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6 cursor-pointer"
                onClick={() => setShowInput((prev) => !prev)}
            >
                {/* Lingkaran kaca pembesar */}
                <motion.circle
                    cx="11"
                    cy="11"
                    r="8"
                    initial={false}
                    animate={{
                        r: showInput ? 0 : 8,
                    }}
                    transition={{ duration: 0.3 }}
                />
                {/* Gagang kaca pembesar → jadi salah satu garis silang */}
                <motion.line
                    x1="21"
                    y1="21"
                    x2="16.65"
                    y2="16.65"
                    initial={false}
                    animate={{
                        x1: showInput ? 18 : 21,
                        y1: showInput ? 6 : 21,
                        x2: showInput ? 6 : 16.65,
                        y2: showInput ? 18 : 16.65,
                    }}
                    transition={{ duration: 0.3 }}
                />
                {/* Garis silang kedua */}
                <motion.line
                    x1="6"
                    y1="6"
                    x2="18"
                    y2="18"
                    strokeOpacity={showInput ? 1 : 0}
                    initial={false}
                    animate={{ strokeOpacity: showInput ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                />
            </motion.svg>

            {/* Input + Button dalam motion.div */}
            <AnimatePresence>
                {showInput && (
                    <motion.div
                        key="search-box"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 5 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute right-10 -top-3 bg-white w-xl p-1 border border-primary rounded-full shadow-md"
                    >
                        <SearchInput />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
