"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
    delay?: number;
}

export default function FadeIn({ children, delay = 0 }: Props) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={false}
            whileInView={
                shouldReduceMotion
                    ? undefined
                    : { opacity: [0.7, 1], y: [20, 0] }
            }
            viewport={{ once: true }}
            transition={{
                duration: 0.5,
                delay: delay,
                ease: "easeOut",
            }}
        >
            {children}
        </motion.div>
    );
}