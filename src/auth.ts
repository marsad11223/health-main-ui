import NextAuth from 'next-auth';
import { NextResponse } from 'next/server';
import { authConfig } from '@/lib/auth-config';
import { getRoleAccess } from '@/lib/utils';

// Extend the User type to include 'role'
declare module 'next-auth' {
    interface User {
        role?: string;
    }
}

// Middleware function
const { auth } = NextAuth({
    ...authConfig,
});

export default auth((request) => {
    const { pathname } = request.nextUrl;
    //const role = request.auth?.user?.role;
    // Inject NEXTAUTH_URL into headers for NextAuth to use

    const isAuthenticated = !!request.auth;

    if (isAuthenticated) {
        const role = request.auth?.user?.role || '';
        const { home, allowed } = getRoleAccess(role);

        //    // 1️⃣ Redirect logged-in users away from /login
        if (pathname === '/login') {
            return NextResponse.redirect(new URL(home, request.url), 307);
        }

        const isStaticAsset =
            pathname.startsWith('/_next') ||
            pathname.startsWith('/favicon.ico') ||
            pathname.startsWith('/api/') ||
            /\.\w+$/.test(pathname); // file with extension (e.g., .css)

        if (!isStaticAsset) {
            const isAllowedPath = allowed.some(
                (prefix) =>
                    pathname === prefix || pathname.startsWith(`${prefix}/`),
            );

            if (!isAllowedPath) {
                console.log('🚫 Not allowed:', pathname);
                return NextResponse.redirect(new URL(home, request.url));
            }
        }

        // 3️⃣ Authenticated & allowed – allow next
        return NextResponse.next();
    }

    // Protect dashboard routes
    const isProtectedRoute = [
        '/facility',
        '/facility-owner',
        '/regulators',
        '/moh',
    ].some((prefix) => request.nextUrl.pathname.startsWith(prefix));

    if (isProtectedRoute && !isAuthenticated) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
});

export const config = {
    matcher: [
        '/login',
        '/facility/:path*',
        '/facility-owner/:path*',
        '/regulators/:path*',
        '/moh/:path*',
        '/api/:path*',
    ],
};
