interface IdeaItem {
  id: number;
  slug: string;
  title: string;
  content: string;
  published_at: string;
}
type dataProps = {
  data: IdeaItem[];
};
export default function CardIdeas({ data }: dataProps) {
  const img = data.small_image?.[0]?.url || data.medium_image?.[0]?.url;
  return (
    <div className="overflow-hidden rounded-lg space-y-3 shadow-md/25">
      <div>
        <img
          src={img}
          alt={data.title}
          loading="lazy"
          className="w-full h-52 object-cover"
        />
      </div>
      <div className="px-5 py-3">
        <p className="font-semibold text-slate-600 line-clamp-3">
          {data.title}
        </p>
        <p className=" font-semibold">{data.title}</p>
      </div>
    </div>
  );
}
