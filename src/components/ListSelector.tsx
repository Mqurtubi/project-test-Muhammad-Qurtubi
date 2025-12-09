type Option = {
  label: string;
  value: string | number;
};

type ListSelectorProps = {
  label: string;
  value: string | number;
  onChange: (value: string | number) => void;
  data: Option[];
};

export default function ListSelector({
  label,
  value,
  onChange,
  data,
}: ListSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">{label}</span>

      <div className="relative">
        <select
          className="
            appearance-none text-sm
            px-4 py-1.5
            rounded-full
            border border-gray-300
            bg-white
            shadow-sm
            pr-8
            cursor-pointer
          "
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {data.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>

        <span
          className="
            pointer-events-none
            absolute right-3 top-1/2 -translate-y-1/2
            text-gray-500
          "
        >
          ▼
        </span>
      </div>
    </div>
  );
}
