import * as React from 'react';
import { CheckboxProps as CheckboxOwnProps } from '@radix-ui/react-checkbox';
interface CheckboxProps extends CheckboxOwnProps {
    name: string;
}
export declare function Checkbox(props: CheckboxProps): React.JSX.Element;
export {};
