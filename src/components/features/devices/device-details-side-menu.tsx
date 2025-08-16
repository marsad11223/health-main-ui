'use client';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { useParams } from 'next/navigation';
import { useGetDeviceDetailsQuery } from '@/store/api-slices/moh/programs/uhc/devices/devices-api';
import { StatusBadge } from '@/components/ui/status-badge';
import Image from 'next/image';
import { useState } from 'react';
import ConfirmDialog from '@/components/common/confirm-dialog';

export default function DeviceDetailsSideMenu() {
    const params = useParams();
    const [showDecommissionDialog, setShowDecommissionDialog] = useState(false);
    const { data: deviceDetails } = useGetDeviceDetailsQuery({
        id: String(params.deviceId),
    });

    const device = deviceDetails?.data?.[0];

    const handleDecommission = () => {
        // Handle decommission logic here
        console.log('Decommissioning device:', device?.id);
        setShowDecommissionDialog(false);
    };

    if (!device) return null;

    return (
        <>
            <div className="flex flex-col space-y-6">
                <StatusBadge
                    variant={device.status.toLowerCase() as any}
                    className="w-fit"
                >
                    {device.status}
                </StatusBadge>

                <div className="flex items-start space-x-4 border-t pt-6">
                    <Image
                        src="/images/Avatar.png"
                        alt="Device Avatar"
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                        <h3 className="font-semibold">{device.facilityName}</h3>
                        <p className="text-sm text-gray-500">
                            {device.modelNumber}
                        </p>
                    </div>
                </div>

                <Button
                    variant="outline"
                    className="mt-4 flex items-center justify-center gap-2 border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600"
                    onClick={() => setShowDecommissionDialog(true)}
                >
                    Decommission Device
                    <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
            </div>

            <ConfirmDialog
                title="Decommission Device"
                description="Are you sure you want to decommission this device? This action cannot be undone."
                open={showDecommissionDialog}
                onOpenChange={setShowDecommissionDialog}
                confirmButtonProps={{
                    variant: 'destructive',
                    onClick: handleDecommission,
                    children: 'Decommission',
                }}
            />
        </>
    );
}
