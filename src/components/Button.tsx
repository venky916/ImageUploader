import React from "react";
import cn from "clsx";

const Button = ({
  variant,
  disabled,
  children,
  className,
 
}: {
  variant: string;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
  
}) => {
  const variants: { [key: string]: string } = {
    primary: "text-base bg-indigo-700 text-white hover:bg-indigo-800",
    secondary:
      "text-sm bg-white text-neutral-900 hover:text-neutral-950 border-[0.5px] border-neutral-200 hover:border-1 hover:bg-neutral-50",
  };

 
  return (
    <button
      className={cn(
        `${variants[variant]}`,
        ` inline-flex px-4 py-2.5 rounded-sm  items-center shadow-sm gap-1.5 focus:outline-none focus:ring-4
          focus:ring-indigo-500/10
           disabled:cursor-not-allowed
           disabled:bg-neutral-100 disabled:text-neutral-400 disabled:border-none disabled:shadow-none 
           cursor-pointer  transition-colors duration-500 w-fit`,
        className
      )}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
