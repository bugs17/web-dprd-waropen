"use client"
import { usePathname } from 'next/navigation'
import Navbar from '../navbar'

const NavbarDinamic = () => {
    const pathname = usePathname()

    const isDashboard = pathname.startsWith("/dashboard");
    const isLogin = pathname.startsWith("/login");
    const isLaunching = pathname.startsWith("/launching");
    const isEnter = pathname.startsWith("/enter");
    const hideFooter = isDashboard || isLogin || isLaunching || isEnter;

    return <>{!hideFooter && <Navbar />}</>;
  
}

export default NavbarDinamic