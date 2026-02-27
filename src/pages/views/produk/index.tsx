import { useRouter } from "next/router"
import { useEffect,useState } from "react"

const Products = () => {
    /*
    const [isLogin, setIsLogin] = useState(false);
    const {push} = useRouter();
    useEffect(() => {
        if (!isLogin) {
            push("auth/login");
        }
    },[]); */
    return(
        <div>
            <h1 className="text-center text-blue 
            p10 m-4 shadow-lg">Halaman Produk</h1>
            <br /><br />
            <button>Beli</button>
            <button>Jual</button>
        </div>
    )
}

export default Products