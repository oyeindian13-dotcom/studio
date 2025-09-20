
"use client";

import { useEffect } from 'react';
import './splash-screen.css';

interface SplashScreenProps {
    storeName: string;
    onFinished: () => void;
}

export default function SplashScreen({ storeName, onFinished }: SplashScreenProps) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onFinished();
        }, 4000); // Duration of the splash screen in ms

        return () => clearTimeout(timer);
    }, [onFinished]);

    return (
        <div className="splash-screen">
            <div className="splash-background">
                {/* Animated background elements */}
                {[...Array(20)].map((_, i) => (
                    <div key={i} className="splash-shape"></div>
                ))}
            </div>
            <div className="splash-content">
                <h1 className="splash-title">Welcome to</h1>
                <h2 className="splash-store-name">{storeName}</h2>
            </div>
        </div>
    );
}
