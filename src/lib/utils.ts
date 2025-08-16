import { clsx, type ClassValue } from 'clsx';
import { NextRequest } from 'next/server';
import { ROUTES } from './constants/routes';
import { twMerge } from 'tailwind-merge';
import CryptoJS from 'crypto-js';
import { Shift } from '@/types/types';

export const getRolePath = (role: string): string => {
    const rolePathMap: { [key: string]: string } = {
        'Facility Admin': ROUTES.facilityOwner.dashboard('1').home,
        'Facility Incharge': ROUTES.facilityOwner.dashboard('1').home,
        Admin: ROUTES.facilityOwner.dashboard('1').home,
        'Safaricom/Vendor': ROUTES.moh.dashboard('1').home,
        'Sub-County Admin': ROUTES.facilityOwner.dashboard('1').home,
        'County Admin': ROUTES.facilityOwner.dashboard('1').home,
    };

    return rolePathMap[role] || '/';
};

export const getRoleAccess = (
    role: string,
): { home: string; allowed: string[] } => {
    switch (role) {
        case 'Facility Admin':
        case 'Facility Incharge':
        case 'Admin':
        case 'Sub-County Admin':
        case 'County Admin':
            return {
                home: ROUTES.facilityOwner.dashboard('1').home,
                allowed: ['/facility-owner'], // allowed prefixes
            };

        case 'Safaricom/Vendor':
            return {
                home: ROUTES.moh.dashboard('1').home,
                allowed: ['/moh'],
            };

        default:
            return {
                home: '/',
                allowed: ['/login'],
            };
    }
};
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function timeAgo(value: Date | string): string {
    const date = typeof value === 'string' ? new Date(value) : value;

    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

    let interval = Math.floor(seconds / 31536000);

    if (interval > 0) {
        return interval === 1 ? `${interval} yr ago` : `${interval} yrs ago`;
    }

    interval = Math.floor(seconds / 2592000);
    if (interval > 0) {
        return interval === 1 ? `${interval} mon ago` : `${interval} mons ago`;
    }

    interval = Math.floor(seconds / 86400);
    if (interval > 0) {
        return interval === 1 ? `${interval} day ago` : `${interval} days ago`;
    }

    interval = Math.floor(seconds / 3600);
    if (interval > 0) {
        return interval === 1 ? `${interval} hr ago` : `${interval} hrs ago`;
    }

    interval = Math.floor(seconds / 60);
    if (interval > 0) {
        return interval === 1 ? `${interval} min ago` : `${interval} mins ago`;
    }

    return `${Math.floor(seconds)} sec ago`;
}

export function getUrlParams(req: NextRequest, filterKeys?: string[]) {
    const queryString = req.url.split('?')[1] || '';
    const urlSearchParams = new URLSearchParams(queryString);

    const page = parseInt(urlSearchParams.get('page') || '1', 10);
    const limit = parseInt(urlSearchParams.get('limit') || '10', 10);

    const currentTab = urlSearchParams.get('currentTab') || '';
    const id = parseInt(urlSearchParams.get('id') || '');

    const search = urlSearchParams.get('search');

    const filters: Record<string, string[]> = {};
    if (!filterKeys) {
        for (const [key, value] of urlSearchParams.entries()) {
            const match = key.match(/^filters\[(.*?)\](?:\[(\d+)\])?$/);
            if (match) {
                const filterKey = match[1];
                if (!filters[filterKey]) {
                    filters[filterKey] = [];
                }
                filters[filterKey].push(value);
            }
        }
    }

    return { page, limit, filters, search, currentTab, id };
}

// data-encryptions
const encryptionSecret = process.env.NEXT_PUBLIC_CRYPTO_ENCRYPTION_STRING || '';

export const encrypt = (data: string): string => {
    return CryptoJS.AES.encrypt(data, encryptionSecret).toString();
};

export const decrypt = (cypherText: string): any => {
    try {
        const bytes = CryptoJS.AES.decrypt(cypherText, encryptionSecret);
        return bytes.toString(CryptoJS.enc.Utf8);
    } catch (error) {
        throw new Error(
            'Decryption failed. Please check your key and cypherText. error:' +
                error,
        );
    }
};

export const getFiltersFromSearchParams = (
    searchParams: URLSearchParams,
): Record<string, string | string[]> => {
    const filters: Record<string, string | string[]> = {};
    searchParams.forEach((value, key) => {
        if (key.startsWith('filter_')) {
            const filterKey = key.replace('filter_', '');
            filters[filterKey] = value.includes(',') ? value.split(',') : value;
        }
    });
    return filters;
};

export const getTransactionsRoute = (pathname: string) => {
    if (pathname.startsWith('/facility-owner')) {
        return ROUTES.facilityOwner.dashboard('1').afyapay.allTransactions;
    }

    if (pathname.startsWith('/professionals')) {
        return ROUTES.professionals.dashboard('1').afyapay.allTransactions;
    }

    // Default fallback
    return ROUTES.facility.dashboard('1').afyapay.allTransactions;
};

export function getShiftDurationInMinutes(shift: Shift): number {
    const { startDate, startTime, endDate, endTime } = shift;

    const startDateTime = new Date(`${startDate}T${startTime}`);
    let endDateTime = new Date(`${endDate}T${endTime}`);

    if (endDateTime < startDateTime) {
        endDateTime = new Date(endDateTime.getTime() + 24 * 60 * 60 * 1000);
    }

    const durationInMilliseconds =
        endDateTime.getTime() - startDateTime.getTime();

    const durationInMinutes = durationInMilliseconds / (1000 * 60);

    return durationInMinutes;
}
