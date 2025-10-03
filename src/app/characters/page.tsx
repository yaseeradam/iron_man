import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { characters } from "@/lib/data";
import placeholderImages from '@/lib/placeholder-images.json';

export default function CharactersPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Character Profiles</h1>
        <p className="mt-2 text-muted-foreground md:text-lg">In-depth bios of Tony Stark, his allies, and adversaries.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {characters.map((character) => {
          const charImage = placeholderImages.placeholderImages.find(p => p.id === character.imageId);
          return (
            <Card key={character.name} className="overflow-hidden group transition-all duration-300 hover:border-accent hover:shadow-lg hover:shadow-accent/10 transform hover:-translate-y-1">
              {charImage && (
                  <div className="aspect-video relative w-full">
                    <Image
                      src={charImage.imageUrl}
                      alt={character.name}
                      data-ai-hint={charImage.imageHint}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{character.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{character.bio}</CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
