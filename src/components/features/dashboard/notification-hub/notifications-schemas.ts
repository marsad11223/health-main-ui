import { z } from 'zod';

export const licenseRenewalSchema = z
    .object({
        sentTo: z.enum(['single', 'group'], {
            required_error: 'Select Recipient Type',
        }),
        recipients: z
            .array(z.coerce.number().int())
            .min(1, { message: 'At least one recipient is required' }),
        reminderDate: z.string().trim().optional(),
        reminderTime: z.string().trim().optional(),
        sendMessage: z.enum(['now', 'later']).default('later').optional(),

        message: z.string({ required_error: 'Message is required' }).trim(),
        attachments: z.array(z.coerce.number().int()).optional(),
    })
    .superRefine((data, ctx) => {
        if (
            data.sendMessage === 'now' &&
            (data.reminderDate?.trim().length ||
                data.reminderTime?.trim().length)
        ) {
            ctx.addIssue({
                path: ['sendMessage'],
                code: 'custom',
                message: 'Date and Time provided. Please select Later',
            });
        }
        if (data.sendMessage === 'later') {
            if (!data.reminderDate) {
                ctx.addIssue({
                    path: ['reminderDate'],
                    code: 'custom',
                    message: 'Reminder date is required for scheduling ',
                });
            }
            if (!data.reminderTime) {
                ctx.addIssue({
                    path: ['reminderTime'],
                    code: 'custom',
                    message: 'Reminder time is required for scheduling ',
                });
            }
        }
    });

export type LicenseRenewalPayload = z.infer<typeof licenseRenewalSchema>;

export interface SystemNotification {
    id: any;
    imageUrl?: string;
    title: string;
    description: string;
    link?: string;
    date: string;
    sent?: boolean;
}
