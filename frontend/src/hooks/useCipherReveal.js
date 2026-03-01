import { useState, useEffect, useRef, useCallback } from 'react';

const CIPHER_CHARS = '0123456789ABCDEFabcdef!@#$%^&*()_+{}|:<>?~`';
const HEX_PREFIXES = ['0x', '\\x', '#', ''];

/**
 * Custom hook that scrambles a numeric value through random hex codes
 * and symbols for a dramatic "decryption" reveal effect.
 */
export function useCipherReveal(finalValue, {
    duration = 1500,
    suffix = '',
    decimals = 1,
    active = true
} = {}) {
    const [displayValue, setDisplayValue] = useState('---');
    const [isDecrypting, setIsDecrypting] = useState(false);
    const intervalRef = useRef(null);
    const timeoutRef = useRef(null);
    const initRef = useRef(null);

    const startDecryption = useCallback((formattedFinal, targetLen, dur, sfx) => {
        const startTime = Date.now();
        setIsDecrypting(true);

        intervalRef.current = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / dur, 1);
            const lockedChars = Math.floor(progress * targetLen);

            let scrambled = '';
            for (let i = 0; i < targetLen; i++) {
                if (i < lockedChars) {
                    scrambled += formattedFinal[i];
                } else if (formattedFinal[i] === '.') {
                    scrambled += '.';
                } else {
                    const prefix = progress < 0.3
                        ? HEX_PREFIXES[Math.floor(Math.random() * HEX_PREFIXES.length)]
                        : '';
                    scrambled += prefix
                        ? prefix[Math.floor(Math.random() * prefix.length)]
                        : CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
                }
            }
            setDisplayValue(scrambled + sfx);
        }, 40);

        timeoutRef.current = setTimeout(() => {
            clearInterval(intervalRef.current);
            setDisplayValue(formattedFinal + sfx);
            setIsDecrypting(false);
        }, dur);
    }, []);

    const resetDisplay = useCallback(() => {
        setDisplayValue('---');
        setIsDecrypting(false);
    }, []);

    useEffect(() => {
        clearInterval(intervalRef.current);
        clearTimeout(timeoutRef.current);
        clearTimeout(initRef.current);

        if (finalValue == null || !active) {
            initRef.current = setTimeout(resetDisplay, 0);
            return () => clearTimeout(initRef.current);
        }

        const formattedFinal = typeof finalValue === 'number'
            ? finalValue.toFixed(decimals)
            : String(finalValue);

        const targetLen = formattedFinal.length;

        // Kick off the decryption in a microtask to avoid sync setState in effect
        initRef.current = setTimeout(
            () => startDecryption(formattedFinal, targetLen, duration, suffix),
            0
        );

        return () => {
            clearInterval(intervalRef.current);
            clearTimeout(timeoutRef.current);
            clearTimeout(initRef.current);
        };
    }, [finalValue, duration, suffix, decimals, active, startDecryption, resetDisplay]);

    return { displayValue, isDecrypting };
}
