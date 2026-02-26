import { useRouter } from "next/router"
import { useEffect,useState } from "react"

const Products = () => {
    const [isLogin, setIsLogin] = useState(false);
    const {push} = useRouter();
    useEffect(() => {
        if (!isLogin) {
            push("auth/login");
        }
    },[]);
    return(
        <div>
            Halaman Produk
            <br /><br />
            <button>Beli</button>
            <button>Jual</button>
        </div>
    )
}

export default Products