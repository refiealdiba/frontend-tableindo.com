import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CartCard() {
    return (
        <div className="flex border-b py-4 ps-3">
            <div className="flex-1 flex">
                <Image
                    src="/meja.jpg"
                    width={80}
                    height={80}
                    alt="Product Image"
                    className="object-contain border rounded-md "
                />
                <div className="flex-1 ml-4">
                    <h3 className="text-lg font-semibold">Product Name</h3>
                    <p className="text-sm text-muted-foreground">
                        Product Description
                    </p>
                    <div className="flex items-center justify-between mt-2">
                        <span className="text-lg font-bold">$19.99</span>
                        {/* <button className="bg-primary text-white py-1 px-2 rounded">
                            Remove
                        </button> */}
                    </div>
                </div>
                <div className="ml-4 flex items-center cursor-pointe p-4">
                    <Button className="flex items-center justify-center border rounded-full w-8 h-8 bg-red-100 hover:bg-red-200">
                        <X className="text-red-600" size={20} />
                    </Button>
                </div>
            </div>
        </div>
    );
}
