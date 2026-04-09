import { useSession } from "next-auth/react"

const ProfileEditScreen = () => {
    const {data}:any = useSession()
    return(
        <div>
            <h1>Halaman Profil</h1>
            <p>Selamat Datang, {data?.user?.fullname}</p>
        </div>
    )
}

export default ProfileEditScreen