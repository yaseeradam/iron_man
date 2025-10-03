import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { suits } from "@/lib/data";
import placeholderImages from '@/lib/placeholder-images.json';
import { Badge } from "@/components/ui/badge";

export default function SuitsPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Suit Database</h1>
        <p className="mt-2 text-muted-foreground md:text-lg">Detailed profiles of every Iron Man suit.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
        {suits.map((suit) => {
          const suitImage = placeholderImages.placeholderImages.find(p => p.id === suit.imageId);
          return (
            <Card key={suit.name} className="overflow-hidden flex flex-col group transition-all duration-300 hover:border-accent hover:shadow-lg hover:shadow-accent/10 transform hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{suit.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                {suitImage && (
                  <div className="aspect-[3/4] relative w-full rounded-md overflow-hidden mb-4">
                    <Image
                      src={suitImage.imageUrl}
                      alt={suit.name}
                      data-ai-hint={suitImage.imageHint}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <CardDescription>{suit.description}</CardDescription>
                <div className="mt-4 flex-grow flex flex-col justify-end">
                    <h3 className="font-semibold text-foreground mb-2">Capabilities</h3>
                    <p className="text-sm text-muted-foreground">{suit.capabilities}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
