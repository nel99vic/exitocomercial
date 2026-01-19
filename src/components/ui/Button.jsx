import React from 'react';
import { Loader2 } from 'lucide-react';
import './Button.css';

export const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    isLoading = false,
    disabled,
    // eslint-disable-next-line no-unused-vars
    as: Component = 'button',
    ...props
}) => {
    const isDisabled = disabled || isLoading;

    return (
        <Component
            className={`btn btn--${variant} btn--${size} ${className}`}
            disabled={isDisabled}
            {...props}
        >
            {isLoading && <Loader2 className="btn__spinner" size={18} />}
            <span className="btn__content">{children}</span>
        </Component>
    );
};
