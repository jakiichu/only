import type {RefObject} from "react";

interface ICirclePointItemProps {
    text: string;
    index: number;
    pointsRef: RefObject<HTMLDivElement[]>
    currentStage: number;
    rotation: number;
    currentRotation: number;

    onClick(index: number): void

    onLeave(index: number): void

    onEnter(index: number): void
}

export type {ICirclePointItemProps}
