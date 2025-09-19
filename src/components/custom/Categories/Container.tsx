import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import Card from "./Card";
import Link from "next/link";

const data = [{ name: "Sofa" }, { name: "Table" }, { name: "Lamp" }];

export default function Categories() {
    return (
        <Carousel className="w-full max-w-4xl mx-auto">
            <CarouselContent className="-ml-2">
                {/* {Array.from({ length: 10 }).map((_, index) => (
                    <CarouselItem
                        key={index}
                        className="pl-9 md:basis-1/2 lg:basis-1/7"
                    >
                        <Link href={"#"}>
                            <Card />
                        </Link>
                    </CarouselItem>
                ))} */}
                {data.map((item, index) => (
                    <CarouselItem
                        key={index}
                        className="pl-9 md:basis-1/2 lg:basis-1/7"
                    >
                        <Link href={"#"}>
                            <Card name={item.name} />
                        </Link>
                    </CarouselItem>
                ))}
                {data.map((item, index) => (
                    <CarouselItem
                        key={index}
                        className="pl-9 md:basis-1/2 lg:basis-1/7"
                    >
                        <Link href={"#"}>
                            <Card name={item.name} />
                        </Link>
                    </CarouselItem>
                ))}
                {data.map((item, index) => (
                    <CarouselItem
                        key={index}
                        className="pl-9 md:basis-1/2 lg:basis-1/7"
                    >
                        <Link href={"#"}>
                            <Card name={item.name} />
                        </Link>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselNext
                className="cursor-pointer"
                size="icon"
                variant="outline"
            />
            <CarouselPrevious
                className="cursor-pointer"
                size="icon"
                variant="outline"
            />
        </Carousel>
    );
}
