import React from "react";
import cn from "clsx";

const LinkButton2 = ({
  children,
  icon: Icon,
  disabled = false,
}: {
  children: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
}) => {
  return (
    <button
      className={cn(
        "bg-white cursor-pointer text-sm flex items-center gap-2 px-3 py-2 text-neutral-600 hover:text-neutral-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 rounded-md disabled:cursor-not-allowed disabled:text-neutral-400",

        "[&_svg]:fill-red-900 [&_svg]:transition-colors [&_svg]:duration-200 hover:[&_svg]:fill-yellow-500",

        // SVG hover styling - this affects the icon
        ` /* For custom SVGs with fill attributes */
        [&_svg]:fill-red-600 hover:[&_svg]:fill-yellow-500
        [&_svg[fill]]:!fill-red-600 hover:[&_svg[fill]]:!fill-yellow-500
        
        /* For custom SVGs with stroke attributes */
        [&_svg]:stroke-red-600 hover:[&_svg]:stroke-yellow-500
        [&_svg[stroke]]:!stroke-red-600 hover:[&_svg[stroke]]:!stroke-yellow-500`
      )}
      disabled={disabled}
    >
      <Icon className="size-4" />
      {children}
    </button>
  );
};

export default LinkButton2;
