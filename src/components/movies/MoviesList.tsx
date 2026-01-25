import { MovieCategory } from "@components/movies/MovieCategory";
import { useCategory } from "@/hooks/UseCategory";

type Props = {
  categories: string[];
};

export const MoviesList = ({ categories }: Props) => {
  const {setCategoryMap} = useCategory();

  return (
    <>
    <div className="mt-28 mb-8">
      {categories.map((category) => {
        return (
          <div key={category}
            ref={(ref) => {
            setCategoryMap(category, ref);
            }} 
            className={"relative"}>
            <MovieCategory 
              key={category}
              categoryID={category}
              categoryName={category}
            />
          </div>
        );
      })}
    </div>
    </>
  );
};
