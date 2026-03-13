import { Download, Languages, Mic2, Wand2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/40 bg-gradient-to-b from-anime-primary/5 via-background to-background">
      <div className="absolute inset-0 bg-[url('/assets/generated/hero-banner.dim_1200x400.png')] bg-cover bg-center opacity-10" />
      <div className="container relative py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-anime-primary/20 bg-anime-primary/10 px-4 py-2 text-sm font-medium text-anime-primary">
            <Wand2 className="h-4 w-4" />
            AI-Powered Dubbing Technology
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Transform Anime Clips with
            <span className="bg-gradient-to-r from-anime-primary to-anime-secondary bg-clip-text text-transparent">
              {" "}
              AI English Dubbing
            </span>
          </h1>

          <p className="mb-12 text-lg text-muted-foreground md:text-xl">
            Upload your favorite anime scenes in any language and let our AI
            create natural English voiceovers with perfect timing and
            customizable voice styles.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={<Languages className="h-6 w-6" />}
              title="Auto Detection"
              description="Detects Japanese, Chinese, Korean & more"
            />
            <FeatureCard
              icon={<Mic2 className="h-6 w-6" />}
              title="Voice Styles"
              description="Multiple accents & characteristics"
            />
            <FeatureCard
              icon={<Wand2 className="h-6 w-6" />}
              title="Perfect Sync"
              description="AI-matched timing & lip-sync"
            />
            <FeatureCard
              icon={<Download className="h-6 w-6" />}
              title="Easy Export"
              description="Download your dubbed videos"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-border/50 bg-card p-6 text-center transition-all hover:border-anime-primary/50 hover:shadow-lg">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-anime-primary/10 text-anime-primary">
        {icon}
      </div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
