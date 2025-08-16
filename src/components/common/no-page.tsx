'use client';
import { AlertTriangle } from 'lucide-react';

export default function UnderConstruction() {
    return (
        <div className="flex h-screen flex-col items-center justify-center text-center">
            <AlertTriangle className="mb-4 h-16 w-16 text-yellow-500" />
            <h1 className="mb-2 text-3xl font-bold">Under Construction</h1>
            <p className="text-lg text-gray-500">
                This page is currently being built. Please check back later.
            </p>
        </div>
    );
}
