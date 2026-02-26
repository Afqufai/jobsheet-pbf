import { useRouter } from "next/router";

const halamanKategori = () => {
    const { query } = useRouter();
    return (
        <div>
            <h1>Halaman Kategori</h1>
            <p>List Kategori:</p>
            <ul>
                {Array.isArray(query.slug) ? query.slug.map((item, index)=>(
                    <li key={index}>{item}</li>
                )) : (<li>query.slug</li>)}
            </ul>
        </div>
    )
}

export default halamanKategori;