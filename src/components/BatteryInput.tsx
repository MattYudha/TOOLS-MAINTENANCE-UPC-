import React from 'react';
import { cn } from '../utils/cn';

interface BatteryInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    unit?: string;
    isError?: boolean;
    isWarning?: boolean;
}

export const BatteryInput = React.forwardRef<HTMLInputElement, BatteryInputProps>(
    ({ className, unit, isError, isWarning, type = "tel", ...props }, ref) => {
        return (
            <div className="relative flex items-center w-full">
                <input
                    ref={ref}
                    type={type}
                    className={cn(
                        // Base styles
                        "flex w-full rounded-md border border-input bg-black/20 px-3 py-2 text-base ring-offset-background",
                        "file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        "disabled:cursor-not-allowed disabled:opacity-50 transition-colors font-mono text-center",
                        // Height enforcement for touch targets (44px standard)
                        "h-11 md:h-10",
                        // Validation states
                        isError && "border-destructive/50 text-destructive bg-destructive/5 focus-visible:ring-destructive",
                        isWarning && "border-yellow-500/50 text-yellow-500 bg-yellow-500/5 focus-visible:ring-yellow-500",
                        // Right padding if unit exists
                        unit && "pr-8",
                        className
                    )}
                    {...props}
                />
                {unit && (
                    <span className="absolute right-3 text-[10px] text-muted-foreground font-bold pointer-events-none uppercase tracking-wider">
                        {unit}
                    </span>
                )}
            </div>
        );
    }
);

BatteryInput.displayName = "BatteryInput";
