import {ScrollTimeline} from "@/components/lightswind/scroll-timeline.tsx"

const events = [
    {
        year: "2023",
        title: "Major Achievement",
        subtitle: "Organization Name",
        description: "Description of the achievement."
    },
    {
        year: "2022",
        title: "Important Milestone",
        subtitle: "Organization Name",
        description: "Details about the milestone."
    },
    {
        year: "2022",
        title: "Important Milestone",
        subtitle: "Organization Name",
        description: "Details about the milestone."
    },
    {
        year: "2022",
        title: "Important Milestone",
        subtitle: "Organization Name",
        description: "Details about the milestone."
    },
]

export function AnimatedTimeline() {
    return (
        <div>
            <ScrollTimeline
                events={events}
                title="My Journey"
                subtitle="Scroll to explore the timeline"
                progressIndicator={true}
                cardAlignment="alternating"
                revealAnimation="fade"
            />
        </div>

    )
}