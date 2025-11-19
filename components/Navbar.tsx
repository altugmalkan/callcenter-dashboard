"use client";
"use client";
import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

export const Navbar = () => {
    const { scrollY } = useScroll();
    const [visible, setVisible] = useState(true);

    useMotionValueEvent(scrollY, "change", (current) => {
        // Check if current is not undefined and is a number
        if (typeof current === "number") {
            let direction = current - scrollY.getPrevious()!;

            if (scrollY.get() < 50) {
                setVisible(true);
            } else {
                if (direction < 0) {
                    setVisible(true);
                } else {
                    setVisible(false);
                }
            }
        }
    });

    return (
        <motion.nav
            initial={{
                y: -100,
                opacity: 0,
            }}
            animate={{
                y: visible ? 0 : -100,
                opacity: visible ? 1 : 0,
            }}
            transition={{
                duration: 0.2,
            }}
            className={cn(
                "flex max-w-fit fixed top-10 inset-x-0 mx-auto border border-white/10 dark:border-white/10 rounded-full bg-black/50 dark:bg-black/50 backdrop-blur-md shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] px-8 py-4 items-center justify-center space-x-4",
            )}
        >
            <Link
                href="/"
                className={cn(
                    "relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-600 dark:hover:text-neutral-300 hover:text-neutral-500"
                )}
            >
                <span className="block sm:hidden">Home</span>
                <span className="hidden sm:block text-sm font-medium">Home</span>
            </Link>
            <Link
                href="#features"
                className={cn(
                    "relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-600 dark:hover:text-neutral-300 hover:text-neutral-500"
                )}
            >
                <span className="block sm:hidden">Features</span>
                <span className="hidden sm:block text-sm font-medium">Features</span>
            </Link>
            <Link
                href="#pricing"
                className={cn(
                    "relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-600 dark:hover:text-neutral-300 hover:text-neutral-500"
                )}
            >
                <span className="block sm:hidden">Pricing</span>
                <span className="hidden sm:block text-sm font-medium">Pricing</span>
            </Link>
            <Link
                href="#signup"
                className={cn(
                    "relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-600 dark:hover:text-neutral-300 hover:text-neutral-500"
                )}
            >
                <span className="block sm:hidden">Contact</span>
                <span className="hidden sm:block text-sm font-medium">Contact</span>
            </Link>
            <Link href="#signup">
                <button className="border text-sm font-medium relative border-neutral-200 dark:border-white/[0.2] text-black dark:text-white px-4 py-2 rounded-full">
                    <span>Get Started</span>
                    <span className="absolute inset-x-0 w-1/2 mx-auto -bottom-px bg-gradient-to-r from-transparent via-blue-500 to-transparent  h-px" />
                </button>
            </Link>
        </motion.nav>
    );
};
