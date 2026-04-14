import type { ReactNode } from "react";

interface TextInputProps {
    label?: string;
    type?: string;
    placeholder?: string;
    hint?: string;
    error?: string;
    startAttachment?: ReactNode | undefined
    endAttachment?: ReactNode | undefined
}

export default function TextInput({
    label, type = "text", placeholder, hint, error, startAttachment, endAttachment
}: TextInputProps) {
    return (
        <div className="flex flex-col gap-1">
            {label &&
                <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {label}
                </label>
            }

            <div className="flex w-full rounded-lg border px-3 items-center py-2 gap-1 focus-within:ring-2 focus-within:ring-blue-500">
                {!!startAttachment && startAttachment}
                <input
                    type={type}
                    placeholder={placeholder}
                    className={`flex-1 text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-white
          outline-none transition-colors
          

          ${error
                            ? "border-red-400 dark:border-red-500"
                            : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                        }`}
                />
                {!!endAttachment && endAttachment}
            </div>

            {hint && <span className="text-xs text-gray-400">{hint}</span>}
            {error && <span className="text-xs text-red-500">{error}</span>}
        </div>
    );
}