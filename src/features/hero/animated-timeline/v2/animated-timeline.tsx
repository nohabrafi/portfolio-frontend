import TimelineItem from './timeline-item.tsx';
import './animated-timeline.css';

const EVENTS = [
    {year: '2021', title: 'Started as backend dev', desc: 'Node.js, PostgreSQL, API design.'},
    {year: '2022', title: 'Took on frontend work', desc: 'React, out of necessity, then out of interest.'},
    {year: '2023', title: 'Started owning deployments', desc: 'VPS, nginx, Docker, CI basics.'},
    {year: '2024', title: 'Fullstack with a devops edge', desc: 'Comfortable across the whole stack.'},
    {year: '2024', title: 'Fullstack with a devops edge', desc: 'Comfortable across the whole stack.'},
];

export function AnimatedTimeline() {
    return (
        <div className={'w-full h-full flex justify-center'}>
            <div className="timeline">
                {EVENTS.map((event, i) => (
                    <TimelineItem key={event.year} index={i} delay={i * 100}>
                        <span className={`${(i + 1) % 2 === 0 ? "timeline-dot-right" : "timeline-dot-left"}`} />
                        <div className="timeline-card">
                            <span className="timeline-year">{event.year}</span>
                            <h3>{event.title}</h3>
                            <p>{event.desc}</p>
                        </div>
                    </TimelineItem>
                ))}
            </div>
        </div>
    );
}