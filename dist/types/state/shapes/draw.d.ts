import * as React from 'react';
import { TLBounds, TLTransformInfo, TLShapeUtil } from '@tldraw/core';
import type { DrawShape } from '../../types';
type T = DrawShape;
type E = SVGSVGElement;
export declare class DrawUtil extends TLShapeUtil<T, E> {
    type: "draw";
    pointsBoundsCache: WeakMap<number[][], TLBounds>;
    rotatedCache: WeakMap<DrawShape, number[][]>;
    strokeCache: WeakMap<DrawShape, number[][]>;
    getShape: (props: Partial<T>) => T;
    Component: React.ForwardRefExoticComponent<Pick<import("@tldraw/core").TLComponentProps<DrawShape, SVGSVGElement, any>, "shape" | "events" | "onShapeChange" | "onShapeBlur" | "isEditing" | "isBinding" | "isHovered" | "isSelected" | "isGhost" | "isChildOfSelected" | "meta"> & React.RefAttributes<SVGSVGElement>>;
    Indicator: (props: {
        shape: DrawShape;
        meta: any;
        isHovered: boolean;
        isSelected: boolean;
    }) => JSX.Element;
    create: (props: {
        id: string;
    } & Partial<T>) => DrawShape;
    getBounds: (shape: DrawShape) => TLBounds;
    hitTestBounds: (shape: DrawShape, brushBounds: TLBounds) => boolean;
    transform: (shape: DrawShape, bounds: TLBounds, { initialShape, scaleX, scaleY }: TLTransformInfo<DrawShape>) => Partial<DrawShape>;
}
/**
 * Turn an array of points into a path of quadradic curves.
 *
 * @param points The points returned from perfect-freehand
 * @param closed Whether the stroke is closed
 */
export declare function getSvgPathFromStroke(points: number[][], closed?: boolean): string;
export declare function dot([x, y]: number[]): string;
export declare function dots(points: number[][]): string;
export declare const draw: DrawUtil;
export {};
