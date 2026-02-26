import { useRouter } from "next/router";

const SlugIdentification = () => {
    const { query } = useRouter();
    return(
        <div>
            <h1>Halaman Blog Slug</h1>
            <p>Jenis Siput: {query.slug}</p>
        </div>
    )
}

export default SlugIdentification