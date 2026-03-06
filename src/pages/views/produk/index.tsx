import styles from "./produk.module.scss";

type ProductType = {
  id: string;
  name: string;
  prize: number;
  image: string;
  category: string;
};

const TampilanProduk = ({ products }: { products: ProductType[] }) => {
  return (
    <div className={styles.produk}>
      <h1 className={styles['produk__title']}>Daftar Produk</h1>
      <div className={styles['produk__content']}>
        {products.length > 0 ? (
          <>
            {products.map((product: ProductType) => (
              <div key={product.id} className={styles['produk__content__item']}>
                <div className={styles['produk__content__item__image']}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    width={200} 
                    style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                  />
                </div>
                <h4 className={styles['produk__content__item__name']}>{product.name}</h4>
                <p className={styles['produk__content__item__category']}>{product.category}</p>
                <p className={styles['produk__content__item__price']}>
                  Rp {product.prize.toLocaleString()}
                </p>
              </div>
            ))}
          </>
        ) : (
          <div className={styles['produk__content__skeleton']}>
            <div className={styles['produk__content__skeleton__image']}></div>
            <div className={styles['produk__content__skeleton__name']}></div>
            <div className={styles['produk__content__skeleton__category']}></div>
            <div className={styles['produk__content__skeleton__prize']}></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TampilanProduk;