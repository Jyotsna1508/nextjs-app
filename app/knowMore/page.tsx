import Link from "next/link";

export default function KnowMore() {
    return(
        <>
        <h1>
            Know more
        </h1>
        <button className="bg-amber-200 p-6 text-black"><Link href="/">Home Page</Link></button>
        </>
        
    )
}