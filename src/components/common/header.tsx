import { NavLink } from "react-router";
export function Header() {
    return(
    <header className = "bg-green-800 border-b border-green-800 sticky top-0 z-50">
      <div className = "max-w-7x1 mx-auto px-6 sm:px-6 lg:px-8">
        <div className = "flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <NavLink to="/home" className= "text-x1 font-bold text-white">
              <img src="/images/reallogo.png" className="w-7 h-7"/>
            </NavLink>
          </div>  

          <nav className="space-x-4">
            <NavLink to ="/home"  className="text-sm font-medium text-white hover:text-green-500 transition-colors">Home</NavLink>
            <NavLink to="/about" className="text-sm font-medium text-white hover:text-green-500 transition-color">About</NavLink>
              <NavLink to="/contact" className="text-white font-medium hover:text-green-500 transition-colors">
                <button>Contact</button>
              </NavLink>
          </nav>
        </div>

      </div>

    </header>

  )
  }