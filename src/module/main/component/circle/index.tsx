import {type ReactNode, useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import style from './index.module.scss';
import {CirclePointItem} from "./component/item";
import type {RootState} from "@/store/core.ts";
import {useDispatch, useSelector} from "react-redux";
import {changeStage} from "@/module/main/slice";
import {emitter} from "@/common/emitter";
import type {IEmitter} from "@/common/emitter/interface.ts";

const BASE_ANGLE = 30;

const Circle = (): ReactNode => {
    const pointsRef = useRef<HTMLDivElement[]>([]);
    const items = useSelector((state: RootState) => state.counter.stagesItems)
    const currentStage = useSelector((state: RootState) => state.counter.stage)
    const dispatch = useDispatch();

    const [isDisable, setIsDisable] = useState(false);
    const currentRotationTurn = 360 / (items.length)

    const onEnter = (index: number) => {
        if (isDisable) return
        const el = pointsRef.current[index];
        const span = el.querySelector('span');
        const p = el.querySelector('p');

        gsap.killTweensOf([el, span, p]);

        gsap.to(el, {
            scale: 4.6,
            duration: 0.3,
            ease: 'power2.out',
            backgroundColor: '#F4F5F9',
        });

        gsap.to([span, p], {
            opacity: 1,
            duration: 0.2,
            delay: 0.1,
            overwrite: 'auto',

        });
    };

    const onLeave = (index: number) => {
        if (isDisable) return
        const el = pointsRef.current[index];
        const span = el.querySelector('span');
        const p = el.querySelector('p');

        gsap.killTweensOf([el, span, p]);

        gsap.to(el, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.inOut',
            backgroundColor: '#1f2a44',
            overwrite: 'auto',
        });

        gsap.to([span, p], {
            opacity: 0,
            duration: 0.15,
            overwrite: 'auto',
        });


    };


    const handleRotate = ({prev, index}: IEmitter["handle-click"]) => {
        setIsDisable(true)
        if (isDisable) return

        const circle = document.getElementById('circle');
        const currentRotation = gsap.getProperty(circle, 'rotation') as number;

        gsap.to(circle, {
            rotate: currentRotation + (prev - index) * currentRotationTurn,
            duration: 0.8,
            ease: 'power2.inOut',
        });

        pointsRef.current.forEach(dot => {
            const currentRotation = gsap.getProperty(dot, 'rotation') as number;

            gsap.to(dot, {
                rotate: currentRotation - (prev - index) * currentRotationTurn,
                duration: 0.8,
                ease: 'power2.inOut',
            });
        })
        setTimeout(() => {
            setIsDisable(false)
        }, 1000)
    }


    const onClick = (index: number) => {
        const prev = currentStage;

        dispatch(changeStage(index));

        onLeave(prev);
        onEnter(index);

        handleRotate({index, prev});
    };


    useEffect(() => {
        onEnter(currentStage)

        emitter.on("handle-click", ({index, prev}) => {
            onLeave(prev);
            onEnter(index);
            handleRotate({index, prev})
        })

        return () => {
            emitter.off("handle-click")
        }
    }, [])

    return (
        <div id='circle' className={style.circle}>
            <div className={style.inner}>
                {items.map((value, index) =>
                    <CirclePointItem
                        currentRotation={currentRotationTurn}
                        rotation={BASE_ANGLE}
                        currentStage={currentStage}
                        onEnter={onEnter}
                        onLeave={onLeave}
                        onClick={onClick}
                        pointsRef={pointsRef}
                        index={index}
                        text={value.title}
                        key={index}
                    />)}
            </div>
        </div>
    );
};

export default Circle;
