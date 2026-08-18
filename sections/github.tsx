import { SectionHeading } from "@/components/shared/section-heading";
import { GitHubDashboard } from "@/components/github/github-dashboard";
import { getGitHubData } from "@/lib/github";

/** Server component - fetches GitHub data (cached, ISR) and renders the dashboard. */
export async function GitHub() {
  const data = await getGitHubData();

  return (
    <section
      id="github"
      className="relative scroll-mt-24 px-6 py-28 sm:px-10 sm:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="left"
          eyebrow="Open Source & Engineering"
          title="How I engineer, in the open."
          description="Building through production software, developer tooling, and continuous experimentation - here's the activity behind it."
        />

        <div className="mt-14">
          <GitHubDashboard data={data} />
        </div>
      </div>
    </section>
  );
}
