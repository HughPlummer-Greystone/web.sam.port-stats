import type { ReactNode, MouseEventHandler } from 'react';

interface ButtonProps {
    children: ReactNode;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    disabled?: boolean;
    className?: string;
}

const Button = ({children, onClick, disabled, className}: ButtonProps) => {
    return (
        <button 
            onClick={onClick} 
            disabled={disabled} 
            className={className}
            type="button">
            {children}
        </button>
    );
}

export default Button;