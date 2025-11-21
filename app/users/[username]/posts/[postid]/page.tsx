'use client';

import { useParams } from "next/navigation";

export default function PostDetails() {
    const post = useParams();
    return (
        <>
        <h1>Post Details</h1>
        <p>Username: {post.username}</p>
        <p>Post ID: {post.postid}</p>
        </>
    )
}
    