import useParallax from "../hooks/useParallax";
type HeaderIdeasProps = {
  imageUrl: string;
};
export default function HeaderIdeas({ imageUrl }: HeaderIdeasProps) {
  const offset = useParallax();
  return (
    <div
      className="w-full h-80 bg-cover bg-no-repeat bg-center [clip-path:polygon(0_0,100%_0,100%_60%,0_100%)] "
      style={{
        backgroundImage: `url(${imageUrl})`,
      }}
    >
      <div
        style={{ transform: `translateY(${offset * 0.3}px)` }}
        className="flex flex-col items-center h-full justify-center text-white"
      >
        <p className="text-4xl font-semibold">Ideas</p>
        <p className="text-lg">Where all our great things begin</p>
      </div>
    </div>
  );
}
