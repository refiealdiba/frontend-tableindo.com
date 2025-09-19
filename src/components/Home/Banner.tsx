import Image from "next/image";
import { Button } from "../ui/button";

export default function Banner() {
    return (
        <div className="max-w-5xl mx-auto my-10 bg-secondary flex rounded-lg">
            <Image
                src="/banner.jpg"
                alt="Banner Image"
                width={1000}
                height={300}
                className="w-full h-auto rounded-lg"
            />
            <div className="p-6 flex flex-col justify-evenly text-white">
                <h2 className="text-primary font-bold text-4xl">Lorem Ipsum</h2>
                <p className="text-foreground tracking-wide">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Commodi explicabo placeat illo ea voluptatum possimus
                    consequatur deleniti consequuntur deserunt non?
                </p>
                <div>
                    <Button size="lg" className="text-md">
                        Shop Now
                    </Button>
                </div>
            </div>
        </div>
    );
}
