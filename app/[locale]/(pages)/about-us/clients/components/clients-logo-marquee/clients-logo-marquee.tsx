import Image from 'next/image';

type Client = {
  id: string;
  name: string;
  logo: {
    src: string;
    alt: string;
  };
};

type ClientsLogoMarqueeProps = {
  clients: Client[];
};

export default function ClientsLogoMarquee({ clients }: ClientsLogoMarqueeProps) {
  const duplicatedClients = [...clients, ...clients];

  return (
    <section className="relative overflow-hidden bg-white text-gray-800 shadow-xl max-h-50">
      <div className="marquee">
        <div className="marquee-content">
          {duplicatedClients.map((client, index) => (
            <div
              key={`${client.id}-${index}`}
              className="relative shrink-0 h-40 flex items-center justify-center"
            >
              <Image
                quality={100}
                height={200}
                width={200}
                src={client.logo.src}
                alt={client.logo.alt}
                title={client.logo.alt}
                className="block h-auto w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
