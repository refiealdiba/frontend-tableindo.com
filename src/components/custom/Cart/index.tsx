"use client";
import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import CartContainer from "./Container";
import { AnimatePresence, motion } from "framer-motion";

export default function Cart() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div
                className="relative cursor-pointer"
                onClick={() => setIsOpen(true)}
            >
                <div className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-secondary text-primary text-sm flex items-center justify-center font-bold">
                    3
                </div>
                <ShoppingCart color="#222831" />
            </div>
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Overlay tidak dianimasikan dan tidak ikut bergeser */}
                        <div
                            className="fixed inset-0 bg-black opacity-50 z-40 cursor-default"
                            onClick={() => setIsOpen(false)}
                        />
                        {/* Cart panel di kanan, dianimasikan */}
                        <motion.div
                            key="cart-panel"
                            initial={{ x: 400, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 400, opacity: 0 }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 30,
                            }}
                            className="fixed top-0 bottom-0 right-0 min-h-screen bg-white w-sm py-4 border shadow-lg z-50 cursor-default flex flex-col"
                        >
                            <CartContainer onClose={() => setIsOpen(false)} />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
