import { NavLink } from "react-router";

export function Footer(){
    return (
            <footer className="bg-blue-600 order-t border-gray-200 mt-auto">
                <div className="max-w-7x1 mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col items-center justify-between gap-4">
               <p className="text-sm text-white text-center font-bold sm:text-left">
                © {new Date().getFullYear()} MyApp. All rights reserved.
               </p>

                <div className="flex items-center gap-4">
                    <NavLink to="/" className="text-sm text-white hover:text-gray-900 transition-colors">Home</NavLink>
                    <NavLink to="/" className="text-sm text-white hover:text-gray-900 transition-colors">About</NavLink>
                    <NavLink to="/" className="text-sm text-white hover:text-gray-900 transition-colors">Contact</NavLink>
                </div>
               </div>
               </div>
            </footer>
    )
}