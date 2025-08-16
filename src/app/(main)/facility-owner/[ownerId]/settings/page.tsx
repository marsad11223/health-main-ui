import SettingsCard from '@/components/features/dashboard/settings/settings-card';
import {
    UserSetting,
    ClusterSetting,
    NotificationsSetting,
    SecurityIcon,
} from '@/assets/svgs';
import { ROUTES } from '@/lib/constants/routes';

export default function DashboardHomePage() {
    return (
        <div className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2 md:grid-cols-3">
            <SettingsCard
                title="Account Settings"
                description="Configure Account Settings"
                icon={<UserSetting />}
                viewHref={
                    ROUTES.facilityOwner.dashboard('1').settings.account.me
                }
            />
            <SettingsCard
                title="Cluster Settings"
                description="Configure Cluster Settings"
                icon={<ClusterSetting />}
                viewHref={ROUTES.facilityOwner.dashboard('1').settings.clusters}
            />
            <SettingsCard
                title="Notification Settings"
                description="Configure Notification Settings"
                icon={<NotificationsSetting />}
                viewHref={
                    ROUTES.facilityOwner.dashboard('1').settings.notifications
                }
            />
            <SettingsCard
                title="Security settings"
                description="Configure your Security Settings"
                icon={<SecurityIcon />}
                viewHref={ROUTES.facilityOwner.dashboard('1').settings.security}
            />
        </div>
    );
}
