'use client';
import { LoaderIcon } from '@/assets/svgs';
import React from 'react';

type LoaderVariant = 'spinner' | 'bounce' | 'ripple';

interface LoaderProps {
    variant?: LoaderVariant;
    text?: string;
    size?: 'small' | 'medium' | 'large' | 'extra_small';
    color?: string;
    visible?: boolean;
}

const Loader: React.FC<LoaderProps> = ({
    variant = 'spinner',
    text,
    size = 'medium',
    color = '#3b82f6',
    visible,
}) => {
    const sizeClasses: any = {
        extra_small: 'w-3 h-3',
        small: 'w-4 h-4',
        medium: 'w-8 h-8',
        large: 'w-12 h-12',
    };

    const fontClasses: any = {
        extra_small: '.6rem',
        small: '.8rem',
        medium: '1.5rem',
        large: '2rem',
    };

    const renderLoader = () => {
        switch (variant) {
            case 'spinner':
                return (
                    <div
                        className={`${sizeClasses[size]} animate-spin`}
                        style={{ color }}
                    >
                        <LoaderIcon />
                    </div>
                );

            case 'bounce':
                return (
                    <div className="flex space-x-1">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className={`${sizeClasses[size]} animate-bounce rounded-full`}
                                style={{
                                    animationDelay: `${i * 0.1}s`,
                                    backgroundColor: color,
                                }}
                            />
                        ))}
                    </div>
                );

            case 'ripple':
                return (
                    <div className="relative">
                        <div
                            style={{ borderColor: color }}
                            className={`${sizeClasses[size]} absolute animate-[ripple_1s_cubic-bezier(0,0.2,0.8,1)_infinite] rounded-full border-4`}
                        />
                        <div
                            style={{ borderColor: color }}
                            className={`${sizeClasses[size]} absolute animate-[ripple_1s_cubic-bezier(0,0.2,0.8,1)_infinite_-0.5s] rounded-full border-4`}
                        />
                    </div>
                );
        }
    };

    if (visible) {
        return (
            <div className="flex items-center justify-center gap-2">
                {renderLoader()}
                {text && (
                    <span
                        className={`text-sm font-medium`}
                        style={{
                            color: color ?? '',
                            fontSize: fontClasses[size],
                        }}
                    >
                        {text}
                    </span>
                )}
            </div>
        );
    }

    return null;
};

export default Loader;
