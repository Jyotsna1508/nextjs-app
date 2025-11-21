const UserProfilePage = async (props: any) => {
    const user = await props.params;
    return (
        <>
        <h1>User profile</h1>
        <p>Username: {user.username}</p>
        </>
    )

}
export default UserProfilePage;