import { ChevronDown } from "lucide-react"
import { useId, type ReactNode, type SelectHTMLAttributes } from "react"

interface SelectOption {
    value: string
    label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string
    error?: string
    icon?: ReactNode
    fullWidth?: boolean
    options: SelectOption[]
}

const Select = ({
    label,
    options,
    icon,
    error,
    fullWidth = true,
    className = "",
    id,
    ...rest
}: SelectProps) => {
    const generatedId = useId()
    const selectId = id ?? generatedId

    return (
        <div className={`${fullWidth ? "w-full" : ""} mb-4`}>
            {label && (
                <label
                    htmlFor={selectId}
                    className="block text-sm font-medium text-gray-50 mb-2"
                >
                    {label}
                </label>
            )}

            <div className="relative">
                {icon && (
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 pointer-events-none">
                        {icon}
                    </div>
                )}

                <select
                    id={selectId}
                    {...rest}
                    className={`
                        block w-full bg-gray-700 py-3 pr-10 rounded-2xl text-sm
                        border outline-none appearance-none
                        ${icon ? "pl-10" : "pl-4"}
                        ${error
                            ? "border-red-500 focus:border-red-500"
                            : "border-gray-500 focus:border-primary-500"}
                        ${className}
                    `}
                >
                    {options.map(option => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>

                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <ChevronDown className="h-5 w-5 text-gray-50" />
                </div>
            </div>

            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    )
}

export default Select
