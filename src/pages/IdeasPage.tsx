import HeaderIdeas from "../components/HeaderIdeas";
import ListHeader from "../components/ListHeader";
import ListIdeas from "../components/ListIdeas";
import Pagination from "../components/PaginationIdeas";
import useIdeasData from "../hooks/useIdeasData";

export default function IdeasPage() {
  const {
    data,
    meta,
    loading,
    page,
    setPage,
    pageSize,
    setPageSize,
    sort,
    setSort,
  } = useIdeasData();

  const totalPages = meta?.last_page || 1;

  return (
    <div className="pt-20 space-y-8">
      <HeaderIdeas imageUrl="https://images.unsplash.com/photo-1755155476649-f8192d2188e9" />

      <ListHeader
        pageSize={pageSize}
        setPageSize={setPageSize}
        sort={sort}
        setSort={setSort}
        total={meta.total}
        start={meta.from}
        end={meta.to}
      />
      {loading ? (
        <p>loading...</p>
      ) : (
        <ListIdeas data={data} loading={loading} />
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
