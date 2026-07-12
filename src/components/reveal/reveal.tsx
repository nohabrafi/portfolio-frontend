import {useEffect, useRef, useState} from 'react';
import './animation.css';

export default function Reveal({children, delay = 0, className = ''}: { children: React.ReactNode, delay: number, className?: string }) {
    const [visible, setVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            {threshold: 0.15}
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
            style={{transitionDelay: visible ? `${delay}ms` : '0ms'}}
        >
            {children}
        </div>
    );
}