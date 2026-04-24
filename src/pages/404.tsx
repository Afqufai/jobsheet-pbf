import styles from "@/styles/404.module.scss"
import { Geist_Mono } from "next/font/google";
import Link from "next/link";
import Image from "next/image";

const font = Geist_Mono({
    subsets: ['latin']
})

const Custom404 = () => {
    return(
        <div className={`${styles.error} ${font.className}`}>
            <Image
                src="/gateway.jpg"
                alt="404"
                className={styles.error__image}
                width={720}
                height={300}
            />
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