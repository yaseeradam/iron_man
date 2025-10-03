import { Card, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import { gallery } from "@/lib/data";
import placeholderImages from '@/lib/placeholder-images.json';

export default function GalleryPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Concept Art Gallery</h1>
        <p className="mt-2 text-muted-foreground md:text-lg">A high-resolution gallery of concept art and schematics.</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {gallery.map((item) => {
          const galleryImage = placeholderImages.placeholderImages.find(p => p.id === item.imageId);
          return (
            <Card key={item.imageId} className="overflow-hidden group relative">
              {galleryImage && (
                <div className="aspect-video">
                  <Image
                    src={galleryImage.imageUrl}
                    alt={item.title}
                    data-ai-hint={galleryImage.imageHint}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <CardFooter className="absolute bottom-0 z-10 p-4">
                <h3 className="text-white font-semibold text-lg drop-shadow-md">{item.title}</h3>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
