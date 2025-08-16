import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

import {
    BarChart,
    Bar,
    XAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

const DUMMY_DATA = [
    {
        name: 'Jan',
        employed: 4000,
        unemployed: 2400,
    },
    {
        name: 'Feb',
        employed: 3000,
        unemployed: 1398,
    },
    {
        name: 'Mar',
        employed: 2000,
        unemployed: 9800,
    },
    {
        name: 'Apr',
        employed: 2780,
        unemployed: 3908,
    },
    {
        name: 'May',
        employed: 1890,
        unemployed: 4800,
    },
    {
        name: 'Jun',
        employed: 2390,
        unemployed: 3800,
    },
    {
        name: 'Jul',
        employed: 3490,
        unemployed: 4300,
    },
    {
        name: 'Aug',
        employed: 4000,
        unemployed: 2400,
    },
    {
        name: 'Sep',
        employed: 3000,
        unemployed: 1398,
    },
    {
        name: 'Oct',
        employed: 2000,
        unemployed: 9800,
    },
    {
        name: 'Nov',
        employed: 2780,
        unemployed: 3908,
    },
    {
        name: 'Dec',
        employed: 1890,
        unemployed: 4800,
    },
];

const data01 = [
    { name: 'Employed', value: 70 },
    { name: 'Unemployed', value: 30 },
];

export default function BarStatCard() {
    return (
        <div className="rounded-xl bg-white p-6 shadow">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">
                    Health Worker Employment Rate
                </h3>
                <Select defaultValue="2024">
                    <SelectTrigger className="w-32">
                        <SelectValue placeholder="Year" />
                    </SelectTrigger>
                    <SelectContent>
                        {['2020', '2021', '2022', '2023', '2024'].map(
                            (item) => (
                                <SelectItem key={item} value={item}>
                                    {item}
                                </SelectItem>
                            ),
                        )}
                    </SelectContent>
                </Select>
            </div>

            <div className="mt-4 flex">
                <div className="h-52 grow">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            width={500}
                            height={300}
                            data={DUMMY_DATA}
                            margin={{
                                top: 20,
                                right: 30,
                                left: 20,
                                bottom: 5,
                            }}
                            barSize={24}
                        >
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="name" />
                            <Tooltip cursor={{ fill: '#eee' }} />
                            <Legend />
                            <Bar
                                dataKey="employed"
                                stackId="a"
                                fill="#0E095A"
                            />
                            <Bar
                                dataKey="unemployed"
                                stackId="a"
                                fill="#168080"
                                radius={[6, 6, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="size-52">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart width={300} height={300}>
                            <Tooltip />
                            <Pie
                                data={data01}
                                dataKey="value"
                                cx="50%"
                                cy="50%"
                                innerRadius={76}
                                outerRadius={100}
                            >
                                <Cell fill="#0E095A" />
                                <Cell fill="#168080" />
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
