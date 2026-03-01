import React from 'react';
import { useCipherReveal } from '../hooks/useCipherReveal';

/**
 * Renders a numeric value with a cryptographic "decryption" scramble animation.
 * Wraps the useCipherReveal hook in a presentational component.
 */
export function CipherText({
    value,
    suffix = '',
    decimals = 1,
    duration = 1500,
    className = '',
    active = true,
}) {
    const { displayValue, isDecrypting } = useCipherReveal(value, {
        duration,
        suffix,
        decimals,
        active,
    });

    return (
        <span
            className={`font-mono tabular-nums transition-colors duration-300 ${isDecrypting ? 'text-primary/80' : ''
                } ${className}`}
        >
            {displayValue}
        </span>
    );
}
