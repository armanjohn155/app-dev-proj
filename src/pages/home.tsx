

import { NavLink } from "react-router";
export default function HomePage(){
  return(
    <>
    
    <main >
      <div className="mt-25">
          <p className="text-white text-9xl font-bold mb-2 text-shadow-md">Come and Explore!</p>
        </div>
        <div>
          <NavLink to="/about" className="text-white text-md hover:underlined">here</NavLink>
        </div>
    </main>
    
    </>
  )
}
