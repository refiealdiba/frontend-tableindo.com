import Image from "next/image";
import Link from "next/link";
import { CircleUser } from "lucide-react";
import { Button } from "../ui/button";
import Cart from "../custom/Cart";
import Search from "../custom/Search";

export default function Navbar() {
    return (
        <nav className="flex justify-around items-center p-3 py-4 border-b">
            <div className="flex justify-between items-center w-full max-w-5xl">
                <div>
                    <Image
                        src={"/logo.svg"}
                        width={100}
                        height={100}
                        alt="tableindo.com"
                    />
                </div>
                <div className="flex justify-between gap-4 items-center">
                    <div className="flex gap-8 border-r-2 pr-4 border-r-primary">
                        <Link href={"/"} className="font-semibold text-primary">
                            Home
                        </Link>
                        <Link
                            href={"/"}
                            className="font-semibold hover:text-primary"
                        >
                            Post
                        </Link>
                        <Link
                            href={"/"}
                            className="font-semibold hover:text-primary"
                        >
                            Categories
                        </Link>
                    </div>
                    <div className="flex gap-6 items-center">
                        <Search />
                        <CircleUser cursor={"pointer"} color="#222831" />
                        <Cart />
                        <Button>Login</Button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
