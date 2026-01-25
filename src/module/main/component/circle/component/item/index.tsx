import {type ReactNode, useRef} from "react";
import type {ICirclePointItemProps} from "./interface.ts";
import style from './index.module.scss'

const CirclePointItem = ({
                             text,
                             index,
                             pointsRef,
                             onLeave,
                             onEnter,
                             currentStage,
                             onClick,
                             currentRotation,
                             rotation
                         }: ICirclePointItemProps): ReactNode => {
    const angle = index * currentRotation + rotation

    const handleEnter = () => {
        if (index === currentStage) return
        onEnter(index)
    }
    const handleLeave = () => {
        if (index === currentStage) return
        onLeave(index)
    }
    const handleClick = () => {
        if (index === currentStage) return
        onClick(index)
    }

    const handleSetElement = (el: HTMLDivElement | null) => {
        if (el) pointsRef.current[index] = el;
    }

    const ref = useRef<HTMLDivElement>(null)


    return (
        <>
            <div ref={ref} className={style.orbit} style={{transform: `rotate(${angle}deg) translateY(-265px)`}}>
                <div
                    onClick={handleClick}
                    onMouseEnter={handleEnter}
                    onMouseLeave={handleLeave}
                    ref={handleSetElement}
                    className={style.point}
                    style={{transform: `rotate(${-angle}deg)`}}
                >
                    <div className={style.innerText}>
                        <span>{index + 1}</span>
                        <p>{text}</p>
                    </div>

                </div>
            </div>
        </>


    );
}

export {CirclePointItem}
