import React, { useState, JSX } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { XIcon, InfoIcon } from 'lucide-react';
import {
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
} from '@/components/ui/form';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

export const Categories = (): JSX.Element => {
    const methods = useForm();
    const { control } = methods;
    // Combined state for categories
    const [categories, setCategories] = useState([
        {
            id: 'radiology',
            label: 'Radiology',
            services: [
                { name: 'MRI Scan', price: 'KES 15,000' },
                { name: 'X-Ray', price: 'KES 6,000' },
                { name: 'Ultrasound', price: 'KES 8,000' },
            ],
        },
        {
            id: 'maternity',
            label: 'Maternity',
            services: [
                { name: 'Antenatal', price: 'KES 20,000' },
                { name: 'Normal Delivery', price: 'KES 7,000' },
                { name: 'Cesarean', price: 'KES 50,000' },
            ],
        },
    ]);

    const removeCategory = (id: string) => {
        setCategories((prev) => prev.filter((cat) => cat.id !== id));
    };

    const removeService = (categoryId: string, index: number) => {
        setCategories((prev) =>
            prev.map((cat) =>
                cat.id === categoryId
                    ? {
                          ...cat,
                          services: cat.services.filter((_, i) => i !== index),
                      }
                    : cat,
            ),
        );
    };

    const addService = (categoryId: string) => {
        const newService = { name: 'New Service', price: 'KES 0' };
        setCategories((prev) =>
            prev.map((cat) =>
                cat.id === categoryId
                    ? { ...cat, services: [...cat.services, newService] }
                    : cat,
            ),
        );
    };

    return (
        <FormProvider {...methods}>
            <Card className="flex flex-col rounded-xl border border-[#eaecf0] bg-white py-8 md:p-6">
                <CardContent>
                    {/* Primary Service Category Select */}
                    <FormField
                        control={control}
                        name="primaryServiceCategory"
                        render={({ field }) => (
                            <FormItem className="flex w-full flex-col gap-2">
                                <FormLabel className="text-gray-700">
                                    Primary Service Category
                                </FormLabel>
                                <Select
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                >
                                    <SelectTrigger className="bg-basewhite shadow-shadow-xs w-full truncate border-[#cfd4dc] text-left">
                                        <SelectValue placeholder="Select primary service category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="radiology">
                                            Radiology
                                        </SelectItem>
                                        <SelectItem value="maternity">
                                            Maternity
                                        </SelectItem>
                                        <SelectItem value="cardiology">
                                            Cardiology
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormDescription className="text-gray-600">
                                    Start to type and select your service from
                                    the multiselect dropdown
                                </FormDescription>
                            </FormItem>
                        )}
                    />

                    <div className="mt-4 flex w-full flex-col gap-4 px-2 py-0">
                        {categories.map((category) => (
                            <Card
                                key={category.id}
                                className="rounded-[10px] border border-[#eaecf0]"
                            >
                                <CardContent className="p-2 pt-8 md:p-7">
                                    {/* Category Header */}
                                    <div className="mb-4 flex flex-col items-center justify-between space-y-3 md:flex-row md:space-y-0">
                                        <div className="flex items-center gap-2.5">
                                            <div className="md:pl-[13px]">
                                                <Checkbox
                                                    className="h-4 w-4 border-[#0270bd] bg-white"
                                                    checked
                                                />
                                            </div>
                                            <div className="text-lg font-semibold text-[#344053]">
                                                {category.label}
                                            </div>
                                        </div>
                                        <Button
                                            variant="outline"
                                            className="bg-basewhite shadow-shadow-xs w-full border-[#cfd4dc] text-gray-700 md:w-auto"
                                            onClick={() =>
                                                removeCategory(category.id)
                                            }
                                        >
                                            Remove
                                        </Button>
                                    </div>

                                    {/* Services List */}
                                    <div className="flex flex-col gap-3">
                                        {category.services.map(
                                            (service, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-start gap-2.5 p-2.5"
                                                >
                                                    <div className="flex flex-1 flex-col items-start gap-2 md:flex-row">
                                                        <div className="w-full flex-1 md:w-auto">
                                                            <div className="bg-basewhite shadow-shadow-xs flex items-center rounded-lg border border-[#cfd4dc] px-3.5 py-2.5">
                                                                <div className="flex-1 text-base text-gray-900">
                                                                    <span>
                                                                        {
                                                                            service.name
                                                                        }{' '}
                                                                        -{' '}
                                                                    </span>
                                                                    <span className="font-semibold">
                                                                        {
                                                                            service.price
                                                                        }
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <Button
                                                            variant="outline"
                                                            className="bg-basewhite shadow-shadow-xs h-[45px] w-full border-[#cfd4dc] md:w-auto"
                                                        >
                                                            View details
                                                        </Button>
                                                    </div>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-11 p-[13px]"
                                                        onClick={() =>
                                                            removeService(
                                                                category.id,
                                                                index,
                                                            )
                                                        }
                                                    >
                                                        <XIcon className="h-[18px] w-[18px]" />
                                                    </Button>
                                                </div>
                                            ),
                                        )}
                                    </div>

                                    {/* Add New Service Button */}
                                    <div className="mt-2 flex items-start gap-2.5 p-2.5">
                                        <Button
                                            variant="link"
                                            className="h-6 p-0 font-semibold text-[#0270bd]"
                                            onClick={() =>
                                                addService(category.id)
                                            }
                                        >
                                            + Add {category.label} service
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Alert */}
                    <Alert className="mt-4 flex w-full flex-col items-center gap-2.5 border-[#fac414] bg-[#fdf7e2] px-3 py-3 md:flex-row">
                        <div className="flex-shrink-0">
                            <div className="bg-yellow-25 flex h-14 w-14 items-center justify-center rounded-full">
                                <InfoIcon className="h-7 w-7 text-[#fac414]" />
                            </div>
                        </div>
                        <AlertDescription className="text-sm leading-7 text-[#344053]">
                            <span className="font-semibold">
                                Review Your Selections Before Proceeding.
                            </span>{' '}
                            Please carefully review and confirm your selected
                            services and tariffs before proceeding.
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </FormProvider>
    );
};
