import { Lamp, Sofa, Table } from "lucide-react";

const data = [
    { name: "Sofa", icon: Sofa },
    { name: "Table", icon: Table },
    { name: "Lamp", icon: Lamp },
];

export default function Card({ name }: { name: string }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-20 w-16">
            <div className="bg-muted flex items-center justify-center rounded-md px-4 py-2">
                {name === "Sofa" && <Sofa className="text-primary" size={47} />}
                {name === "Table" && (
                    <Table className="text-primary" size={47} />
                )}
                {name === "Lamp" && <Lamp className="text-primary" size={47} />}
            </div>
            <div className="text-center mt-2 text-lg font-bold text-white">
                <p>{name}</p>
            </div>
        </div>
    );
}
