import React from "react";
import { cn } from "@/lib/cn";
type ButtonProps =React.ButtonHTMLAttributes<HTMLButtonElement> &{
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "tertiary";
};
export function Button({children, variant = "primary", className = ""}: ButtonProps){
    const variantStyles = {
  primary: "bg-black text-white hover:bg-gray-800 transition-colors",
  secondary: "bg-white text-gray-900 border border-gray-300 hover:bg-gray-50",
  tertiary: "bg-transparent text-blue-600 hover:underline px-0 py-0 rounded-none",
};
    return (
        <button className={cn("cursor-pointer inline-flex items-center justify-center font-medium hover:bg-gray-800 transition-colors focus:outline-none  px-4 py-1.5 rounded-lg text-sm",
            variantStyles[variant],
            className)}>
                {children}
            </button>
    );

}