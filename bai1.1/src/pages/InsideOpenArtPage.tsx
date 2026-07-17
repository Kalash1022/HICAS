import { FeatureCard, type Feature } from "../components/FeatureCard";

const features: Feature[] = [
  { icon: "grid", title: "4pt grid system", description: "Base on 4pt grid system. Our UI kit help you create perfect white space" },
  { icon: "dropper", title: "Color style", description: "All color in OpenArt are styled. You can change all design color with one click" },
  { icon: "font", title: "Free font", description: "OpenArt use Epilogue font family Available with open licence in gooogle font" },
  { icon: "toggle", title: "Darkmode avaiable", description: "Our UI Kit support darkmode Chage your design to dark mode with one click" },
  { icon: "design", title: "Easy to customize", description: "Create any design with OpenArt UI kits" },
  { icon: "variants", title: "Variant components", description: "All component art variant, easy to design, easy to control" },
];

export function InsideOpenArtPage() {
  return (
    <main className="inside-open-art" data-node-id="1:2">
      <div className="page-content">
        <h1>Inside Open Art</h1>
        <section className="feature-grid" aria-label="Open Art features">
          {features.map((feature) => <FeatureCard key={feature.title} feature={feature} />)}
        </section>
      </div>
    </main>
  );
}
