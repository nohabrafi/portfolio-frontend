import {useEffect, useRef, useState} from 'react';

export default function TimelineItem({children, delay = 0, index}: { children: React.ReactNode, delay: number, index: number }) {
    const [visible, setVisible] = useState(false);
    const ref = useRef(null);
    const i = index + 1;

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect(); // only pop in once, don't re-trigger on scroll up
                }
            },
            {threshold: 0.2}
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`timeline-item ${visible ? 'is-visible' : ''}`}
            style={{
                transitionDelay: visible ? `${delay}ms` : '0ms',
                gridRow: i,
                gridColumn: (i % 2 === 0) ? 2 : 1
            }}
        >
            {children}
        </div>
    );
}