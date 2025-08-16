'use client';
import { useState } from 'react';
import { Switch } from '@/components/ui/switch';

export default function Notifications() {
    const [settings, setSettings] = useState<any>({
        securityAlerts: {
            unusualActivity: false,
            newBrowser: true,
        },
        news: {
            latestNews: false,
            platformUpdates: true,
            emailUpdates: true,
        },
    });

    const handleSwitchChange = (
        category: keyof typeof settings,
        key: string,
    ) => {
        setSettings((prev: any) => ({
            ...prev,
            [category]: {
                ...prev[category],
                [key]: !prev[category][key],
            },
        }));
    };

    return (
        <section className="mt-10 rounded-lg bg-white p-6">
            <p className="text-sm text-[#8C8C8C]">
                You will receive notifications only for the settings you have
                enabled.
            </p>

            {/* Security Alerts Section */}
            <div className="mt-5 border-b border-opacity-10 pb-5">
                <span className="text-sm font-semibold text-[#344054]">
                    Security Alerts
                </span>
                <div className="mt-3 text-sm text-[#344054]">
                    You will get the email notification for what you want.
                </div>
                <div className="mt-3 flex flex-row gap-2">
                    <Switch
                        checked={settings.securityAlerts.unusualActivity}
                        onCheckedChange={() =>
                            handleSwitchChange(
                                'securityAlerts',
                                'unusualActivity',
                            )
                        }
                    />
                    <p className="text-sm text-[#344054]">
                        Email me whenever unusual activity is detected
                    </p>
                </div>
                <div className="mt-3 flex flex-row gap-2">
                    <Switch
                        checked={settings.securityAlerts.newBrowser}
                        onCheckedChange={() =>
                            handleSwitchChange('securityAlerts', 'newBrowser')
                        }
                    />
                    <p className="text-sm text-[#344054]">
                        Email me if a new browser is used to sign in
                    </p>
                </div>
            </div>

            {/* News Section */}
            <div className="mt-5 border-b border-opacity-10 pb-5">
                <span className="text-sm font-semibold text-[#344054]">
                    News
                </span>
                <div className="mt-3 text-sm text-[#344054]">
                    You will get the email notification for what you want.
                </div>
                <div className="mt-3 flex flex-row gap-2">
                    <Switch
                        checked={settings.news.latestNews}
                        onCheckedChange={() =>
                            handleSwitchChange('news', 'latestNews')
                        }
                    />
                    <p className="text-sm text-[#344054]">
                        Notify me by email about the latest news
                    </p>
                </div>
                <div className="mt-3 flex flex-row gap-2">
                    <Switch
                        checked={settings.news.platformUpdates}
                        onCheckedChange={() =>
                            handleSwitchChange('news', 'platformUpdates')
                        }
                    />
                    <p className="text-sm text-[#344054]">
                        Notify me by email about the latest news
                    </p>
                </div>
                <div className="mt-3 flex flex-row gap-2">
                    <Switch
                        checked={settings.news.emailUpdates}
                        onCheckedChange={() =>
                            handleSwitchChange('news', 'emailUpdates')
                        }
                    />
                    <p className="text-sm text-[#344054]">
                        Email me about new platform features and updates
                    </p>
                </div>
            </div>
        </section>
    );
}
