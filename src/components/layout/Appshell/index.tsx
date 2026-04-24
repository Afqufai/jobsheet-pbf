import Navbar from "../navbar";
import Footer from "../footer";
import { useRouter } from "next/router";
import { Roboto } from "next/font/google";
import dynamic0 from "next/dynamic";

const FooterD = dynamic0 (() => import("../footer"), {
    ssr: false
})
const NavbarD = dynamic0 (() => import("../navbar"), {
    ssr: false
})

const roboto = Roboto({
    subsets: ['latin'],
    weight: ['400', '500', '700']
})

const disableNavbar = ['/auth/login', '/auth/register/', '/404'];

type AppShellProps = {
    children: React.ReactNode;
}

const AppShell = (props:AppShellProps) => {
    const {children} = props
    const {pathname} = useRouter();
    return(
        <main className={roboto.className}>
            {!disableNavbar.includes(pathname) && <NavbarD />}
            {children}
            {!disableNavbar.includes(pathname) && <FooterD/>}
        </main>
    )
}

export default AppShell