import * as React from 'react';
interface ColorsProps {
    name: string;
    colors: string[];
    color: string;
    onChange: (color: string) => void;
}
export declare function Colors(props: ColorsProps): React.JSX.Element;
export {};
