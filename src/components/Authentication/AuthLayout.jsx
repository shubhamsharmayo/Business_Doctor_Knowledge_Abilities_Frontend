
import { useState } from 'react'
import Footer from './Footer';
import { Outlet } from 'react-router';
import Navigation from './Navigation';
import { useLoginUser } from '../../api/react-query/useLoginUser';


const AuthLayout = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const {mutate}=useLoginUser()
  return (
    <div>

        <Navigation
        menuOpen={menuOpen} 
        setMenuOpen={setMenuOpen} 
       
        mutate={mutate}
        />    

        <Outlet/>

        <Footer />



    </div>
  )
}

export default AuthLayout