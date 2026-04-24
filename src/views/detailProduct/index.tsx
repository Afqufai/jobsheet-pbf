import { ProductType } from "@/types/product.type";
import styles from "./detailProduct.module.scss"
import Image from "next/image";

const DetailProduk = ({products}: {products: ProductType})=>{
    return (
        <div>
            <h1 className={styles.title}>Detail Produk</h1>
        <div className={styles.produkdetail}>
            <div className={styles.produkdetail__image}>
                {/*<img src={products.image && products.image} alt={products.name} /> */}
                <Image
                    src={products.image && products.image}
                    alt={products.name}
                    width={400}
                    height={400}
                />
            </div>

            <div className={styles.produkdetail__info}>
                <h1 className={styles.produkdetail__name}>{products.name}</h1>
                <p className={styles.produkdetail__category}>{products.category}</p>
                <p className={styles.produkdetail__price}>
                    Rp {products.prize && products.prize.toLocaleString("id-ID")}
                </p>
            </div>
        </div>
        </div>
    )
}

export default DetailProduk;