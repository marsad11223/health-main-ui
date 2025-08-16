import type { NextAuthConfig } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
//import Keycloak from 'next-auth/providers/keycloak';

//const keycloak = Keycloak({
//    clientId: process.env.AUTH_KEYCLOAK_ID,
//    clientSecret: process.env.AUTH_KEYCLOAK_SECRET,
//    issuer: process.env.AUTH_KEYCLOAK_ISSUER,
//    authorization: {
//        params: {
//            scope: 'openid profile email',
//            iss: process.env.AUTH_KEYCLOAK_ISSUER, // Explicitly passing issuer
//        },
//    },
//});
export const authConfig = {
    providers: [
        Credentials({
            name: 'Custom Auth',
            credentials: {
                email: { label: 'Email', type: 'text' },
                role: { label: 'Role', type: 'text' },
                phone: { label: 'Phone', type: 'text' },
                module: { label: 'Module', type: 'text' },
            },

            async authorize(credentials) {
                return {
                    id: 'temp-id',
                    email: credentials.email as string,
                    phone: credentials.phone as string,
                    role: credentials.role as string,
                    module: credentials.module as string,
                };
            },
        }),
        //keycloak,
    ],

    session: {
        strategy: 'jwt',
    },
    callbacks: {
        async jwt({ token, user, trigger }) {
            if (trigger === 'signIn' && user) {
                const u = user as {
                    email: string;
                    role: string;
                    phone: string;
                    module: string;
                };
                token.user = {
                    email: u.email,
                    role: u.role,
                    phone: u.phone,
                    module: u.module,
                };
            }
            return token;
        },
        async session({ session, token }) {
            if (token.user) {
                session.user = token.user as any;
            }
            return session;
        },
    },

    secret: process.env.NEXTAUTH_SECRET,
    trustHost: true,
} as NextAuthConfig;
