import CardIdeas from "./CardIdeas";
export default function ListIdeas({ data, loading }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 px-10">
      {loading ? (
        <p>Loading...</p>
      ) : (
        data.map((item, index) => <CardIdeas data={item} key={index} />)
      )}
    </div>
  );
}
