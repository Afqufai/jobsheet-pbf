import { useRouter } from "next/router";
import { useEffect, useState } from "react";

type ProductType = {
    id: string;
    name: string;
    prize: number;
    size: string;
    category: string
}

const kategori = () => {
    const [products, setProducts] = useState([]);

    const getProduct = () => {
        {
            fetch("/api/produk")
                .then((response) => response.json())
                .then((responsedata) => {
                    setProducts(responsedata.data);
                })
                .catch((error) => {
                    console.error("Error fetching produk:", error);
                });
        }
    }

    useEffect(() => {
        getProduct()
    }, []);

    return (
        <div>
            <h1>Daftar Produk</h1>
            {products.map((product: ProductType) => (
                <div key={product.id}>
                    <h2>{product.name}</h2>
                    <p>Harga: {product.prize}</p>
                    <p>Ukuran: {product.size}</p>
                    <p>Kategori: {product.category}</p>
                </div>
            ))}
            <button type="button" onClick={() => getProduct()}>Refresh</button>
        </div>
    );
};

export default kategori;