//import { useEffect } from "react"
//import { useRouter } from "next/router"
import Image from "next/image"

export default function About() {
    /*
    const router = useRouter()
    const isLogin = false;
    useEffect(() => {
        if (!isLogin) {
            router.push('/auth/login')
        }
    })
        */
    return (
        <div>
            <head>
                <title>
                    About Afrizal
                </title>
                <meta name="description" content="Profil Pribadi." />
            </head>
            <div>
                <h1 data-testid="title">About Page</h1>
                <p><b>Nama:</b> Afrizal Qurratul Faizin</p>
                <p><b>NIM:</b> 2341720083</p>
                <p><b>Program Studi:</b> D4 Teknik Informatika</p>
            </div>
            <div>
                {/*<img src="/evilkey.png" alt="Limbo Key" /> */}
                <Image 
                    src="/evilkey.png"
                    alt="Limbo Key"
                    width={200}
                    height={200}
                />
            </div>
        </div>
    )
}