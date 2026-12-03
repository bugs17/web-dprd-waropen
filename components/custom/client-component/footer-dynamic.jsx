"use client"
import { usePathname } from 'next/navigation'
import Footer from '../footer'

const FooterDinamic = () => {
    const pathname = usePathname()

    const isDashboard = pathname.startsWith("/dashboard");
    const isLogin = pathname.startsWith("/login");
    const isLaunching = pathname.startsWith("/launching");
    const isEnter = pathname.startsWith("/enter");
    const hideFooter = isDashboard || isLogin || isLaunching || isEnter;

    return <>{!hideFooter && <Footer />}</>;
}

export default FooterDinamic