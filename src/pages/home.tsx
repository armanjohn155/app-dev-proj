

import { NavLink } from "react-router";
export default function HomePage(){
  return(
    <>
    
    <main >
      <div className="mt-25">
          <p className="text-blue-900 text-6xl font-bold mb-2 text-shadow-md">Come and Explore!</p>
        </div>
        <div>
          <NavLink to="/about" className="text-blue-900 text-sm hover:underline  ">here</NavLink>
        </div>
    </main>
    
    </>
  )
}
