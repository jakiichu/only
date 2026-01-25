import {type ReactNode, useEffect, useRef} from 'react';
import style from './index.module.scss'
import {useSelector} from "react-redux";
import type {RootState} from "@/store/core.ts";
import gsap from 'gsap';

const CounterDates = (): ReactNode => {
    const stage = useSelector((state: RootState) => state.counter.stage)
    const dateTo = useSelector(
        (state: RootState) => state.counter.stagesItems[stage].dateTo
    )
    const dateFrom = useSelector(
        (state: RootState) => state.counter.stagesItems[stage].dateFrom
    )

    const fromRef = useRef<HTMLParagraphElement>(null)
    const toRef = useRef<HTMLParagraphElement>(null)

    const prevFrom = useRef<number | null>(null)
    const prevTo = useRef<number | null>(null)

    useEffect(() => {
        if (!fromRef.current || !toRef.current) return

        const currentFrom = Number(dateFrom)
        const currentTo = Number(dateTo)

        if (prevFrom.current === null || prevTo.current === null) {
            fromRef.current.innerText = currentFrom.toString()
            toRef.current.innerText = currentTo.toString()
            prevFrom.current = currentFrom
            prevTo.current = currentTo
            return
        }

        gsap.fromTo(
            fromRef.current,
            {innerText: prevFrom.current},
            {
                innerText: currentFrom,
                duration: 0.8,
                ease: 'none',
                snap: {innerText: 1}
            }
        )

        gsap.fromTo(
            toRef.current,
            {innerText: prevTo.current},
            {
                innerText: currentTo,
                duration: 0.8,
                ease: 'none',
                snap: {innerText: 1}
            }
        )

        prevFrom.current = currentFrom
        prevTo.current = currentTo
    }, [dateFrom, dateTo])


    return (
        <div className={style.zIndex}>
            <div className={style.counterDates}>
                <div>
                    <p ref={fromRef} className={`${style.leftItem} ${style.item}`}>
                        {dateFrom}
                    </p>
                    <p ref={toRef} className={`${style.rightItem} ${style.item}`}>
                        {dateTo}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CounterDates;
