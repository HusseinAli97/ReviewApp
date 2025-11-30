const Button = ({
    children,
    onClick = () => {},
    className = "",
    disabled = false,
}) => {
    return (
        <button
            disabled={disabled}
            className={className}
            onClick={onClick}>
            {children}
        </button>
    );
};

export default Button;
