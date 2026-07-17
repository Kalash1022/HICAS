import { FeatureIcon, type IconName } from "./FeatureIcon";

export interface Feature {
  icon: IconName;
  title: string;
  description: string;
}

export function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <article className="feature-card">
      <FeatureIcon name={feature.icon} />
      <h2>{feature.title}</h2>
      <p>{feature.description}</p>
    </article>
  );
}
