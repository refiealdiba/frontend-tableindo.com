import CartCard from "./Card";
import { ShoppingCart, X } from "lucide-react";

interface CartContainerProps {
    onClose: () => void;
}

export default function CartContainer({ onClose }: CartContainerProps) {
    return (
        <>
            {/* Cart panel saja, overlay dipindah ke parent */}
            <div className="relative flex justify-between items-center border-b px-4 pb-4 shadow-sm">
                <div className="flex gap-2 items-center">
                    <ShoppingCart
                        className="text-primary"
                        size={30}
                        strokeWidth={3}
                    />
                    <h2 className="text-lg font-bold text-foreground">
                        Shopping Cart
                    </h2>
                </div>
                <button
                    onClick={onClose}
                    aria-label="Close cart"
                    className="cursor-pointer"
                >
                    <X className="text-foreground" />
                </button>
            </div>
            <div className="py-4 flex flex-col flex-1 overflow-y-auto h-[80vh]">
                {Array.from({ length: 20 }).map((_, index) => (
                    <CartCard key={index} />
                ))}
            </div>
            <div className="px-4 py-2 border-t">
                <button className="w-full bg-primary text-white py-2 rounded">
                    Checkout
                </button>
            </div>
        </>
    );
}
