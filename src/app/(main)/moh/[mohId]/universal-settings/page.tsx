import SettingsCard from '@/components/features/dashboard/settings/settings-card';
import { UserSetting, NotificationsSetting, SecurityIcon } from '@/assets/svgs';
import { ROUTES } from '@/lib/constants/routes';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'HealthPro | Settings',
    other: {
        'theme-color': '#36a5a6',
    },
};

export default function UniversalSettings() {
    return (
        <div className="container pt-4 md:pt-10">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Settings</h1>
                    <p className="font-semibold text-gray-500">
                        Configure Universal settings
                    </p>
                </div>
            </div>
            <div className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2 md:grid-cols-3">
                <SettingsCard
                    title="Health Professional Settings"
                    description="Configure Health Professional Settings"
                    icon={<UserSetting />}
                    viewHref={ROUTES.moh.dashboard('1').healthProfessioals}
                />
                <SettingsCard
                    title="Health Facility settings"
                    description="Configure Health Facility Settings"
                    icon={<NotificationsSetting />}
                    viewHref={ROUTES.moh.dashboard('1').facilityClassifications}
                />
                <SettingsCard
                    title="Regulatory Body settings"
                    description="Configure Health Facility Settings"
                    icon={<SecurityIcon />}
                    viewHref={'#'}
                />
            </div>
        </div>
    );
}
