import Image from "next/image";

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  image?: string;
  rating?: number;
}

export function TestimonialCard({
  quote,
  name,
  title,
  image,
  rating,
}: TestimonialCardProps) {
  return (
    <div className="bg-surface-container-lowest rounded-lg p-8 flex flex-col h-full hover:translate-y-[-4px] transition-transform duration-500">
      {rating && (
        <div className="flex gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              className={`w-5 h-5 ${
                i < rating ? "text-primary-fixed" : "text-surface-container-high"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      )}

      <p className="text-on-surface-variant leading-relaxed italic flex-grow mb-6">
        &ldquo;{quote}&rdquo;
      </p>

      <div className="flex items-center gap-4">
        {image && (
          <Image
            src={image}
            alt={name}
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover border-2 border-primary-fixed"
          />
        )}
        <div>
          <p className="font-bold text-sm">{name}</p>
          <p className="text-on-surface-variant text-xs">{title}</p>
        </div>
      </div>
    </div>
  );
}
