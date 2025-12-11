import Icon from "./Icon";

interface SearchInputProps {
  placeholder?: string;
  defaultValue?: string;
  onSearch?: (value: string) => void;
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

export default function SearchInput({
  placeholder = "ABC 123",
  onSearch,
  value,
  setValue,
}: SearchInputProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-md items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 shadow-sm transition-shadow focus-within:shadow-md"
    >
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        maxLength={6}
        onChange={(e) => setValue(e.target.value)}
        className="flex-1 border-none bg-transparent px-3 py-2 text-gray placeholder:text-gray-400 focus:outline-none focus:ring-0 focus:ring-none"
      />
      <button
        type="submit"
        className="flex items-center justify-center rounded-md bg-blue px-4 py-2 text-white transition-all hover:bg-blue focus:outline-none focus:ring-2 active:translate-x-0.5 active:translate-y-0.5"
        aria-label="Search"
      >
        <Icon icon="fa-solid fa-arrow-right" />
      </button>
    </form>
  );
}
