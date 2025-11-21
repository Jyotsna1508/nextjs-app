const servercomponent = async() => {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await data.json();
    return (
        <div>
            <h1 className="font-bold text-lg mb-4">Posts from Server Component</h1>
            <ul>
                {posts.slice(0, 5).map((post: {id: number; title: string; body: string}) => (
                    <li key={post.id} className="mb-4 p-4 border border-gray-300 rounded">
                        <h2>{post.title}</h2>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    );  

}

export default servercomponent;