import CategoriesSlider from "../custom/Categories";

export default function Categories() {
    return (
        <div className="mx-auto max-w-5xl">
            <h2 className="text-xl font-bold mb-5 text-foreground">
                Categories
            </h2>
            <CategoriesSlider />
        </div>
    );
}
