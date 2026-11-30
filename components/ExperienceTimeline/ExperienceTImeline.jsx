import "./experience-timeline.scss"
import { Timeline } from "@/components/ui/timeline"
import JourneyEntry from "./JourneyEntry"
import { journey } from "@/lib/journey"

function ExperienceTimeline() {
  const data = journey.map((entry) => ({
    title: entry.period,
    content: <JourneyEntry entry={entry} />,
  }))

  return (
    <section className="pt-(--section-padding)" id="experience_section">
      <div className="relative container mx-auto w-full overflow-clip">
        <Timeline data={data} />
      </div>
    </section>
  )
}

export default ExperienceTimeline
