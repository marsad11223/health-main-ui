import { cn } from '@/lib/utils';
import PaymentDetailsModal from '@/components/features/dashboard/afyapay/payment-details-modal';

interface CardProps {
    icon?: any;
    setDefaultAccount: any;
    defaultAccount: number;
    transaction: any;
}

export default function PaymentInfoCard({
    icon,
    transaction,
    defaultAccount,
    setDefaultAccount,
}: CardProps) {
    const handleOnClick = () => {
        setDefaultAccount(transaction.id);
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        setDefaultAccount(transaction.id);
    };
    return (
        <div
            onClick={handleOnClick}
            className={cn(
                'cursor-pointer rounded-lg p-4',
                defaultAccount === transaction.id
                    ? 'border-2 border-[#088AB2] bg-[#ECFDFF]'
                    : 'border border-[#EAECF0] bg-white',
            )}
        >
            <div className="flex flex-row items-start justify-between">
                <div className="flex flex-row justify-start">
                    {icon}
                    <div className="ml-2 flex flex-col">
                        <span className="text-[14px] font-medium text-[#155B75]">
                            {transaction.accountTitle}
                        </span>
                        <span className="text-[14px] font-normal text-[#088AB2]">
                            {transaction.accountNumber}
                        </span>
                        <div className="mt-3 flex flex-row items-center space-x-3">
                            <p
                                className="cursor-pointer text-[14px] font-semibold text-[#06AED4] hover:text-fuchsia-950"
                                onClick={() =>
                                    setDefaultAccount(transaction.id)
                                }
                            >
                                Set as default
                            </p>

                            <PaymentDetailsModal
                                className="cursor-pointer text-[14px] font-semibold text-[#0E7090] hover:text-fuchsia-950"
                                title="Edit"
                                variant={'ghost'}
                                icon={null}
                                accountNumber={transaction.accountNumber}
                            />
                        </div>
                    </div>
                </div>
                <div className="relative flex items-center justify-center">
                    <input
                        type="checkbox"
                        checked={defaultAccount === transaction.id}
                        onChange={handleCheckboxChange}
                        className={`peer h-4 w-4 appearance-none rounded-full border border-primary-500 p-0 opacity-100 ${defaultAccount === transaction.id ? 'bg-primary-500' : 'bg-white'}`}
                    />
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={`pointer-events-none absolute h-3 w-3 text-white transition-opacity duration-200 ${
                            defaultAccount === transaction.id
                                ? 'opacity-100'
                                : 'opacity-0'
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
}
