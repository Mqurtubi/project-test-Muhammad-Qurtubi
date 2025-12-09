import { useEffect, useState } from "react";
import { getIdeas } from "../api/ideas";

export default function useIdeasData() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sort, setSort] = useState("-published_at");

  const [data, setData] = useState([]);
  const [links, setLinks] = useState({});
  const [meta, setMeta] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await getIdeas(page, pageSize, sort);

        setData(res.data);
        setLinks(res.links);
        setMeta(res.meta);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [page, pageSize, sort, setData]);

  return {
    data,
    links,
    meta,
    loading,
    page,
    setPage,
    pageSize,
    setPageSize,
    sort,
    setSort,
  };
}
