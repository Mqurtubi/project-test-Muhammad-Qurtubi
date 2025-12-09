import ListSelector from "./ListSelector";
export interface ListHeaderProps {
  pageSize: number;
  total: number;
  setPageSize: (value: number) => void;
  sort: string;
  setSort: (value: string | number) => void;
  start: number;
  end: number;
}

export default function ListHeader({
  pageSize,
  total,
  setPageSize,
  sort,
  setSort,
  start,
  end,
}: ListHeaderProps) {
  return (
    <div className="flex justify-between px-5 md:px-30">
      <div>
        <p>
          Showing {start}-{end} of {total}
        </p>
      </div>

      <div className="flex space-x-5">
        <ListSelector
          label="Show per Page"
          value={pageSize}
          onChange={(v) => setPageSize(Number(v))}
          data={[
            { label: "10", value: 10 },
            { label: "20", value: 20 },
            { label: "50", value: 50 },
          ]}
        />

        <ListSelector
          label="Sort By"
          value={sort}
          onChange={setSort}
          data={[
            { label: "Newest", value: "-published_at" },
            { label: "Oldest", value: "published_at" },
          ]}
        />
      </div>
    </div>
  );
}
