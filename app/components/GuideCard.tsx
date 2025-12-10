import Image from "next/image";

type GuideCard = {
    name: string;
    description: string;
    image: string | null;
};
type GuideCardProps = {
  name: string;
  description: string;
  image: string | null;
  link: string | null;
};

export default function GuideCard({
  name,
  description,
  image,
  link,
}: GuideCardProps) {
  return (
    <a
      href={link || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="block border rounded-lg shadow-md p-5 bg-white hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-200 cursor-pointer"
    >
      {image && (
        <img
          src={image}
          alt={name}
          className="rounded object-cover w-full h-48 "
        />
      )}

      <h2 className="text-2xl text-slate-950 font-semibold mb-2 pt-2">{name}</h2>
      <p className="text-slate-950 mb-3">{description}</p>

    </a>
  );
}

