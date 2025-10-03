import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, Shield, Users, GalleryHorizontal } from "lucide-react";
import placeholderImages from '@/lib/placeholder-images.json';

const featureLinks = [
  {
    title: "Suit Database",
    description: "Explore every Iron Man suit.",
    href: "/suits",
    icon: <Shield className="size-8 text-accent" />,
  },
  {
    title: "Character Profiles",
    description: "Bios of allies and adversaries.",
    href: "/characters",
    icon: <Users className="size-8 text-accent" />,
  },
  {
    title: "Concept Art Gallery",
    description: "Schematics & behind-the-scenes visuals.",
    href: "/gallery",
    icon: <GalleryHorizontal className="size-8 text-accent" />,
  },
  {
    title: "AI-Powered Trivia",
    description: "Ask the AI anything about Iron Man.",
    href: "/trivia",
    icon: <Bot className="size-8 text-accent" />,
  },
];

export default function Home() {
  const heroImage = placeholderImages.placeholderImages.find(p => p.id === "hero-landing");

  return (
    <div className="flex flex-col items-center">
      <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-black/50 z-10" />
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="relative z-20 container px-4 md:px-6 flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold text-white drop-shadow-lg">
            Stark Codex
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-neutral-200">
            Your ultimate fan encyclopedia for the Iron Man universe.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 font-bold">
            <Link href="/suits">
              Start Exploring <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center">
            Core Archives
          </h2>
          <p className="mt-2 text-center text-muted-foreground md:text-lg">
            Dive deep into the world of Tony Stark.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {featureLinks.map((feature) => (
              <Link key={feature.title} href={feature.href} className="group">
                <Card className="h-full bg-card hover:border-accent transition-all duration-300 transform hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      {feature.icon}
                      <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                    </div>
                    <CardDescription className="pt-2">{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
