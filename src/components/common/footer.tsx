import { NavLink } from "react-router";

export function Footer(){
    return (
            <footer className="bg-green-800 order-t border-green-800 mt-auto">
                <div className="max-w-7x1 mx-auto px-2 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col items-center justify-between gap-4">
               <p className="text-sm text-white text-center font-bold sm:text-left">
                © {new Date().getFullYear()} MyApp. All rights reserved.
               </p>

                <div className="flex items-center gap-4">
                    <a href="https://open.spotify.com/user/31scjjy6q26se6xovg2zejwsxuia" className="text-sm text-white hover:text-gray-900 transition-colors">Spotify</a>
                </div>
               </div>
               </div>
            </footer>
    )
}