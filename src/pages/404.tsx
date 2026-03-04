import styles from "@/styles/404.module.scss"
import { Geist_Mono } from "next/font/google";
import Link from "next/link";

const font = Geist_Mono({
    subsets: ['latin']
})

const Custom404 = () => {
    return(
        <div className={`${styles.error} ${font.className}`}>
            <img src="/gateway.jpg" alt="404" className={styles.error__image} />
            <h1>404 - Halaman Tidak Ditemukan.</h1>
            <p>
                Anda sedang mencari suatu halaman
                <b className={styles.noleft}> yang tidak ada</b>
            </p>
            <p>
            <i className={styles.noleft}>"Apapun yang Anda lakukan di persimpangan, jangan belok kiri."</i>
            </p>
            <br /><br />
            <Link href={'/'}>Kembali ke Home</Link>
        </div>
    )
}

export default Custom404;