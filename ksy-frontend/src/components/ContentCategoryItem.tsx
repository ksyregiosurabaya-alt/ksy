interface ContentCategoryItemProps {
  keyType: string;
  name: string;
  count: number;
  isActive: boolean;
  handleFilter: (name: string) => void;
}

export const ContentCategoryItem = ({
  keyType,
  name,
  count,
  isActive,
  handleFilter,
}: ContentCategoryItemProps) => (
  <button
    className={`flex justify-between w-full px-6 py-4 hover:bg-[#E6E6E6] text-left cursor-pointer ${isActive ? "bg-[#E6E6E6]" : ""}`}
    onClick={() => handleFilter(keyType)}
  >
    <span className="font-medium">{name}</span>
    <span className="font-bold">({count})</span>
  </button>
);
