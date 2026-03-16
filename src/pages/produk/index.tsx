import TampilanProduk from "../../views/produk";
import useSWR from "swr";
import { useEffect, useState } from "react";
import fetcher from "../../utils/swr/fetcher";

//const fetcher = (url: string) => fetch(url).then((res) => res.json)
const kategori = () => {
    const [products, setProducts] = useState([]);
    const { data, error, isLoading } = useSWR("/api/produk", fetcher);
    /*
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
    */

    return (
        <div>
            <TampilanProduk products={isLoading ? [] : data.data}/>
        </div>
    );
};

export default kategori;