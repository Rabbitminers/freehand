import * as React from 'react';
interface SelectProps {
    name: string;
    value: string;
    children: React.ReactNode;
    onDoubleClick: () => void;
    onValueChange: (value: string) => void;
}
export declare function Select({ onValueChange, onDoubleClick, name, value, children, }: SelectProps): React.JSX.Element;
export {};
