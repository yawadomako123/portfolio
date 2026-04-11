const Button = ({
  text,
  className,
  variant = 'primary',
  onClick
}: {
  text: string;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  onClick?: () => void;
}) => {
  const baseClasses = `btn-${variant} ${className ?? ''}`;

  return (
    <button onClick={onClick} className={baseClasses}>
      {text}
    </button>
  );
};

export default Button;