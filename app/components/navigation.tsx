import Link from "next/link";

export default function Navigation(){
    return(
        <nav className="p-4 flex justify-center">
            <ul className="flex gap-4">
                <li>
                    <Link href='/about'>About</Link>
                </li>
                <li>
                    <Link href='/services'>Services</Link>
                </li>
                 <li>
                    <Link href='/knowMore'>know more</Link>
                </li>
                 <li>
                    <Link href='/clientcomponent'>Client Comp</Link>
                </li>
                 <li>
                    <Link href='/servercomponent'>Server Comp</Link>
                </li>
            </ul>
        </nav>
    )
}