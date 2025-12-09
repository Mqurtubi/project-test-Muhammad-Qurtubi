import axios from "axios";

const getIdeas = async (page = 1, size = 10, sort = "-published_at") => {
  const res = await axios.get(
    `/api/ideas?page[number]=${page}&page[size]=${size}&append[]=small_image&append[]=medium_image&sort=${sort}`
  );
  return res.data;
};

export { getIdeas };
