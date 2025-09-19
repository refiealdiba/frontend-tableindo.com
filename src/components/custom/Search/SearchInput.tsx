import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export default function SearchInput() {
    const searchParams = useSearchParams();
    const pathname = searchParams.get("pathname");
    const { replace } = useRouter();

    const handleSearch = useDebouncedCallback((value: string) => {
        const params = new URLSearchParams(searchParams);
        // QUERY SEARCHING URL
        // params.set("page", "1");
        // if (value) {
        //     params.set("search", value);
        // } else {
        //     params.delete("search");
        // }
        // replace(`${pathname}?${params.toString()}`);
        console.log(value);
    }, 300);

    return (
        <div className="flex gap-2 items-center">
            <input
                type="text"
                placeholder="Search..."
                onChange={(e) => handleSearch(e.target.value)}
                className=" px-4 py-2 focus:outline-none outline-none flex-1 transition-all ease-in-out .3s text-sm font-inter w-full"
            />
            <Button className="cursor-pointer rounded-full" size={"icon"}>
                <Search />
            </Button>
        </div>
    );
}
