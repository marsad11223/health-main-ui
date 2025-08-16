import Link from 'next/link';

interface CardProps {
    navTitle: string;
    title: string;
    icon?: any;
    navLink: string;
    description?: string;
}

export default function NavCard({
    navLink = '#',
    navTitle,
    title,
    icon,
    description,
}: CardProps) {
    return (
        <div className="h-auto cursor-pointer rounded-xl bg-white">
            <div className="p-6">
                <div className="mb-5 flex flex-row items-center justify-start space-x-4">
                    {icon}
                    <span>{title}</span>
                </div>
                <p className="text-[14px] text-[#475467] opacity-70">
                    {description}
                </p>
            </div>
            <div className="border-t border-opacity-50 py-4">
                <Link
                    className="float-end mb-4 mr-5 cursor-pointer text-right text-[14px] font-semibold text-blue-500 hover:text-fuchsia-950"
                    href={navLink}
                >
                    {navTitle}
                </Link>
            </div>
        </div>
    );
}
