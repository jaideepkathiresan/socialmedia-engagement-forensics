import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

export function TypewriterText({ text, delay = 0, speed = 30 }) {
    const [displayedText, setDisplayedText] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        setDisplayedText("");
        setIsTyping(true);

        let i = 0;
        const timeoutIds = [];

        // Delay before starting
        const startDelay = setTimeout(() => {
            const typeChar = () => {
                if (i < text.length) {
                    setDisplayedText((prev) => prev + text.charAt(i));
                    i++;
                    timeoutIds.push(setTimeout(typeChar, speed + (Math.random() * 20))); // slight randomize for realism
                } else {
                    setIsTyping(false);
                }
            };
            typeChar();
        }, delay);

        timeoutIds.push(startDelay);

        return () => {
            timeoutIds.forEach(clearTimeout);
        };
    }, [text, delay, speed]);

    return (
        <div className="font-mono">
            <span>{displayedText}</span>
            {isTyping && (
                <motion.span
                    animate={{ opacity: [0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.5 }}
                    className="inline-block w-[8px] h-[16px] bg-primary ml-1 align-middle"
                />
            )}
        </div>
    );
}
