const ProfileEditScreen = () => {
    return(
        <div>
            User Setting Page
            <br /><br />
            <form action="">
                Username: <input type="text" name="Username" id="" /><br />
                Password: <input type="password" name="UserPassword" id="" /><br />
                <input type="checkbox" name="fish" id="" /> Enable Fish<br />
                <button type="submit">Change Profile</button>
            </form>
        </div>
    )
}

export default ProfileEditScreen