import {Link} from "react-router/internal/react-server-client";

const Navbar = () => {
   return (
       <nav className='navbar'>
           <Link to={'/'}>
               <p className='text-2xl font-bold text-gradient'>virtium</p>
           </Link>
           <Link className='primary-button w-fit'>
               Resume Upload
           </Link>
       </nav>
   )
}
export default Navbar;