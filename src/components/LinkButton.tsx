import React from "react";
import cn from "clsx";
import type { IconType } from "react-icons";

const LinkButton = ({
  children,
  icon: Icon,
  disabled = false,
  size = "sm",
}: {
  children?: React.ReactNode;
  icon: IconType;
  disabled?: boolean;
  size?: "sm" | "md";
}) => {

  return (
    <button
      className={cn(
        "inline-flex bg-white cursor-pointer text-sm  items-center gap-1 text-neutral-600 hover:text-neutral-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 rounded-xs  disabled:cursor-not-allowed  disabled:text-neutral-400 w-fit "
      )}
      disabled={disabled}
    >
      <Icon className={cn(size=== "sm" ? "size-3":"size-4")} />
      {children}
    </button>
  );
};

export default LinkButton;
