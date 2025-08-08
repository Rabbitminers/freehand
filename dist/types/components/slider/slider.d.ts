import * as React from 'react';
import { SliderProps as SliderOwnProps } from '@radix-ui/react-slider';
interface SliderProps extends SliderOwnProps {
    value: number[];
    onPointerDown: () => void;
    onPointerUp: () => void;
    onDoubleClick: () => void;
    label?: string;
}
export declare function Slider({ onDoubleClick, onPointerUp, onPointerDown, onValueChange, min, max, step, label, value, ...props }: SliderProps): React.JSX.Element;
export {};
