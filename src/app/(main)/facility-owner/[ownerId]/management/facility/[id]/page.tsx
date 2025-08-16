import { redirect } from 'next/navigation';

const Page = async ({ params }: { params: any }) => {
    const { ownerId, id } = await params;
    redirect(`/facility-owner/${ownerId}/management/facility/${id}/overview`);
};

export default Page;
