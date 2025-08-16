'use client';
import InsurancePreAuthTable from '@/components/features/facility-owner/health/insurance/insurance-pre-auth-table';
import Loader from '@/components/ui/loader';
import { cn } from '@/lib/utils';
import { useGetPreAuthInsurancesQuery } from '@/store/api-slices/facility-owner/health/insurance-api';
import { ClaimsInsurance } from '@/types/types';
import { useState } from 'react';
import InsuranceClaimsTable from '@/components/features/facility-owner/health/insurance/insurance-claims-table';

export default function FacilityOwnerHealthInsurance() {
    const [view, setView] = useState<'preAuth' | 'claims'>('preAuth');

    const { data, isLoading } = useGetPreAuthInsurancesQuery({
        insuranceType: view,
    });

    return (
        <section>
            {/* Tabs */}
            <div className="flex">
                <div className="flex h-10 overflow-hidden rounded-lg border leading-none shadow-sm">
                    {['preAuth', 'claims'].map((_view, index) => (
                        <button
                            key={_view}
                            type="button"
                            onClick={() =>
                                setView(_view as 'preAuth' | 'claims')
                            }
                            className={cn(
                                'flex items-center bg-white px-4 capitalize text-gray-900 duration-200',
                                {
                                    'border-l': index > 0,
                                },
                                {
                                    'bg-primary text-white': view === _view,
                                },
                            )}
                        >
                            {_view}
                        </button>
                    ))}
                </div>
            </div>

            <Loader visible={isLoading} />

            {/* Tabs Content */}
            {/* TODO */}
            <div className="mt-4">
                {view === 'preAuth' ? (
                    <InsurancePreAuthTable
                        data={(data?.data || []).filter(
                            (item) => 'practitioner' in item,
                        )}
                    />
                ) : (
                    <InsuranceClaimsTable
                        data={(data?.data || []).filter(
                            (item): item is ClaimsInsurance =>
                                'facility' in item && 'invoice' in item,
                        )}
                    />
                )}
            </div>
        </section>
    );
}
