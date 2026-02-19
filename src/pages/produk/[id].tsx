import { useRouter } from "next/router";

const HalamanProduk = () => {
    //const Router = useRouter();
    //console.log(Router);
    const { query } = useRouter();
    return(
        <div>
            <h1>Halaman Produk</h1>
            <p>Produk: {query.id}</p>
            <br /><br />
            <button>Beli</button>
            <button>Jual</button>
        </div>
    )
}

export default HalamanProduk