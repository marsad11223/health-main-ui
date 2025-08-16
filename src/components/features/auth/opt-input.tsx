import React, { useState, useRef, ChangeEvent, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react'; // Importing eye icons

interface OTPInputProps {
    length?: number;
    onChange: (otp: string) => void;
    id: string;
    label?: string;
    labelClasses?: string;
    required?: boolean;
    reset?: boolean;
}

const OTPInput: React.FC<OTPInputProps> = ({
    length = 4,
    onChange,
    id,
    label = '',
    labelClasses = '',
    required = true,
    reset = false,
}) => {
    const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
    const [isHidden, setIsHidden] = useState(true);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const value = e.target.value;

        // Allow only numbers and ensure a single character input
        if (/[^0-9]/.test(value) || value.length > 1) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Move focus to the next input if value is entered
        if (value && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }

        // Move focus to the previous input if the value is cleared
        if (!value && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        // Trigger onComplete callback when all fields are filled
        onChange(newOtp.join(''));
    };

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number,
    ) => {
        const key = e.key;
        const newOtp = [...otp];

        if (key === 'Backspace') {
            if (!otp[index] && index > 0) {
                // Move focus to the previous input and delete its value
                inputRefs.current[index - 1]?.focus();
                newOtp[index - 1] = '';
            } else {
                // Clear current input
                newOtp[index] = '';
            }
            setOtp(newOtp);
            onChange(newOtp.join(''));
        }

        if (key === 'Delete') {
            if (index < otp.length - 1) {
                // Move focus to the next input
                inputRefs.current[index + 1]?.focus();
            }
            newOtp[index] = '';
            setOtp(newOtp);
            onChange(newOtp.join(''));
        }
    };

    useEffect(() => {
        if (reset) {
            setOtp(Array(length).fill(''));
            inputRefs.current[0]?.focus(); // Focus on the first input when reset
        }
    }, [reset, length]);

    return (
        <div className="relative w-full">
            <label
                htmlFor={id}
                className={`mb-4 block text-[14px] font-normal text-[#344054] dark:text-gray-100 ${labelClasses}`}
            >
                {label}
                {required && <span className="ml-1 text-red-500">*</span>}
            </label>
            <div className="relative flex justify-center space-x-4" id={id}>
                {otp.map((_, index) => (
                    <input
                        key={index}
                        type={isHidden ? 'password' : 'text'}
                        value={otp[index]}
                        onChange={(e) => handleChange(e, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        ref={(el) => {
                            inputRefs.current[index] = el;
                        }}
                        maxLength={1}
                        className="h-12 w-12 rounded-lg bg-[#E5EBF7] text-center text-[24px] font-bold focus:border-blue-500 focus:outline-none lg:h-[56px] lg:w-[56px]"
                    />
                ))}
                <button
                    type="button"
                    className="flex items-center justify-center"
                    onClick={() => setIsHidden(!isHidden)}
                >
                    {isHidden ? <EyeOff size={24} /> : <Eye size={24} />}
                </button>
            </div>
        </div>
    );
};

export default OTPInput;
