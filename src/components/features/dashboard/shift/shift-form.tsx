import { Button } from '@/components/ui/button';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Label } from '@radix-ui/react-dropdown-menu';
import { format, startOfDay } from 'date-fns';
import { EmployeeShiftCard } from './employee-shift-card';
import { ScrollArea } from '@/components/ui/scroll-area';
import FormInputComponent from '@/components/ui/form-input-component';
import { SearchComboBox } from './search-combo-box';
import { useState } from 'react';
import { createShiftSchema, Shift } from '@/lib/constants/schema';

const employees = [
    {
        id: 1,
        name: 'Katherine Doe',
        role: 'Nurse',
        status: 'Schedule conflict',
        avatar: 'https://via.placeholder.com/150',
        badgeColor: 'bg-red-100 text-red-700',
    },
    {
        id: 2,
        name: 'James Mugo',
        role: 'Doctor',
        status: 'Pending',
        avatar: 'https://via.placeholder.com/150',
        badgeColor: 'bg-yellow-100 text-yellow-700',
    },
    {
        id: 3,
        name: 'Janet Kamau',
        role: 'Doctor',
        status: 'Confirmed',
        avatar: 'https://via.placeholder.com/150',
        badgeColor: 'bg-green-100 text-green-700',
    },
    {
        id: 4,
        name: 'Az Kamau',
        role: 'Doctor',
        status: 'Confirmed',
        avatar: 'https://via.placeholder.com/150',
        badgeColor: 'bg-green-100 text-green-700',
    },
];

export function ShiftForm({
    shift,
    handler,
    submitButtonText = 'Save',
}: {
    shift?: Shift;
    handler: SubmitHandler<Partial<Shift>>;
    submitButtonText?: string;
}) {
    const [shiftEmployees, setEmployees] = useState<typeof employees>([]);
    const [query, setQuery] = useState('');
    const [selectedEmployees, setSelectedEmployees] = useState(
        shift?.assignees ?? [],
    );

    const form = useForm<Shift>({
        resolver: zodResolver(createShiftSchema),
        defaultValues: {
            startDate: shift?.startDate || '',
            startTime: shift?.startTime || '',
            endDate: shift?.endDate || '',
            endTime: shift?.endTime || '',
            assignees: shift?.assignees || [],
            department: shift?.department || 0,
            shiftNote: shift?.shiftNote || '',
        },
    });

    const {
        register,
        formState: { errors, isSubmitting },
    } = form;

    const searchEmployees = (search: string) => {
        let data = Array.from(employees);

        if (search) {
            const lowerCaseSearch = search.toLowerCase();
            data = data.filter((x) =>
                x.name.toLowerCase().includes(lowerCaseSearch),
            );

            setEmployees(data);
        } else {
            setEmployees([]);
        }
    };

    return (
        <form
            onSubmit={form.handleSubmit(handler)}
            className="w-full space-y-3 px-2 text-left"
        >
            <div>
                <Label>Department</Label>
                <Select
                    onValueChange={(value) =>
                        form.setValue('department', value as any)
                    }
                    defaultValue={`${shift?.department}`}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1">Casualty</SelectItem>
                        <SelectItem value="2">Emergency</SelectItem>
                        <SelectItem value="3">Department</SelectItem>
                    </SelectContent>
                </Select>
                {errors.department && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.department.message}
                    </p>
                )}
            </div>

            <div className="grid grid-cols-2 gap-2">
                <FormInputComponent
                    id="startTime"
                    type="time"
                    label="Start Time"
                    {...register('startTime')}
                    error={errors.startTime?.message}
                />
                <FormInputComponent
                    id="startDate"
                    type="date"
                    label="Start Date"
                    {...register('startDate')}
                    error={errors.startDate?.message}
                    min={
                        !shift
                            ? format(startOfDay(new Date()), 'yyy-MM-dd')
                            : undefined
                    }
                />
            </div>
            <div className="grid grid-cols-2 gap-2">
                <FormInputComponent
                    id="endTime"
                    type="time"
                    label="End Time"
                    {...register('endTime')}
                    error={errors.endTime?.message}
                />
                <FormInputComponent
                    id="endDate"
                    type="date"
                    label="End Date"
                    {...register('endDate')}
                    error={errors.endDate?.message}
                    min={
                        !shift
                            ? format(startOfDay(new Date()), 'yyy-MM-dd')
                            : undefined
                    }
                />
            </div>

            <div className="flex w-full flex-col space-y-2">
                <Label className="text-left">Assign shift to Employee</Label>
                <SearchComboBox
                    data={shiftEmployees}
                    setEmployees={setEmployees}
                    query={query}
                    setQuery={setQuery}
                    emptyMessage="No Employee Found"
                    onSearch={(search) => searchEmployees(search)}
                    onSelectItem={(item) => {
                        const isSelected = selectedEmployees.includes(item.id);

                        const updatedSelection = isSelected
                            ? selectedEmployees.filter((id) => id !== item.id)
                            : [...selectedEmployees, item.id];

                        setSelectedEmployees(updatedSelection);
                        form.setValue('assignees', updatedSelection);
                        setQuery('');
                        setEmployees([]);
                    }}
                    renderItem={(item) => item.name}
                    isSelected={(item) => selectedEmployees.includes(item.id)}
                    placeholder="Type to Search"
                />
                {errors.assignees && (
                    <p className="text-sm text-red-500">
                        {errors.assignees.message}
                    </p>
                )}

                {selectedEmployees.length > 0 && (
                    <div>
                        <ScrollArea className="h-auto max-h-[200px] space-y-3 overflow-y-auto">
                            {employees
                                .filter((x) => selectedEmployees.includes(x.id))
                                .map((employee) => (
                                    <EmployeeShiftCard
                                        key={employee.id}
                                        name={employee.name}
                                        onRemove={() => {
                                            const filtered =
                                                selectedEmployees.filter(
                                                    (id) => id !== employee.id,
                                                );
                                            form.setValue(
                                                'assignees',
                                                filtered,
                                            );
                                            setSelectedEmployees(filtered);
                                        }}
                                    />
                                ))}
                        </ScrollArea>
                    </div>
                )}
            </div>
            <FormInputComponent
                id="shiftNote"
                type="textarea"
                label="Leave a note"
                placeholder="Shift note"
                {...register('shiftNote')}
                error={errors.shiftNote?.message}
            />

            <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting && <Loader2 className="size-5 animate-spin" />}
                <span>{submitButtonText ?? 'Save'}</span>
            </Button>
        </form>
    );
}
