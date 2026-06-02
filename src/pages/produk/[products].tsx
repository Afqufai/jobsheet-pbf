import { useRouter } from "next/router";
import fetcher from "@/utils/swr/fetcher";
import useSWR from "swr";
import DetailProduk from "@/views/detailProduct";
import { ProductType } from "@/types/product.type";

/*
CLIENT SIDE
const TampilanProduk = () => {
    const {query} = useRouter()
    const { data, error, isLoading } = useSWR(`/api/produk/${query.products}`, fetcher);
    return (
        <div>
            <DetailProduk products={isLoading ? [] : data.data} />
        </div>
    )
}; 

export default TampilanProduk; 
*/
// SSR
const HalamanProduk = ({ products }: { products: ProductType }) => {
  return (
    <div>
      <DetailProduk products={products} />
    </div>
  );
};

export default HalamanProduk;

export async function getServerSideProps({ params }: { params: { products: string } }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/produk/${params?.products}`);
  const response = await res.json();

  return {
    props: {
      products: response.data || null, 
    },
  };
}

/// SSG - [PRODUCTS]
/*
const HalamanProduk = ({ products }: { products: ProductType }) => {
  return (
    <div>
      <DetailProduk products={products} />
    </div>
  );
};

export default HalamanProduk;

export async function getStaticPaths() {
  const res = await fetch('http://localhost:3000/api/products');
  const response = await res.json();
  
  const paths = response.data.map((products: ProductType) => ({
    params: { products: products.id }
  }));

  return {
    paths,
    fallback: false
  };
}

export async function getStaticProps({ params }: { params: { products: string } }) {
  const res = await fetch(`http://localhost:3000/api/produk/${params?.products}`);
  const response = await res.json();

  return {
    props: {
      products: response.data,
    }
  };
} */