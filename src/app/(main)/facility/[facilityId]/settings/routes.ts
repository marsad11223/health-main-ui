export type RouteConfig = {
    title: string;
    description: string;
    buttonTitle?: string;
    modalTitle?: string;
    search: boolean;
};

export const routes: Record<string, RouteConfig> = {
    '/settings': {
        title: 'Settings',
        description: 'Configure Your Healthpro Settings',
        search: false,
    },
    '/notifications': {
        title: 'Notification Settings',
        description: 'Configure Your Notification Settings',
        search: false,
    },
    '/security': {
        title: 'Security Settings',
        description: 'Configure Your Security Settings',
        search: false,
    },
    '/account': {
        title: 'Account Settings',
        description: 'Configure Your Account Settings',
        search: false,
    },
};
