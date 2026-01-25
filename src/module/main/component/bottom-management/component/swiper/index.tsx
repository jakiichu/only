import {type ReactNode, useRef, useState} from 'react';
import {Swiper as SwiperRoot, SwiperSlide} from 'swiper/react';
import {FreeMode, Navigation} from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/free-mode';

import style from './index.module.scss';
import type {Swiper as SwiperClass} from "swiper/types";
import {useSelector} from "react-redux";
import type {RootState} from "@/store/core.ts";
import type {ISwiperProps} from "./interface.ts";

const Swiper = ({className}: ISwiperProps): ReactNode => {
    const stage = useSelector((state: RootState) => state.counter.stage)
    const items = useSelector((state: RootState) => state.counter.stagesItems[stage].swiperItems)

    const swiperRef = useRef<SwiperClass | null>(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    const scrollNext = () => {
        swiperRef.current?.translateTo(
            swiperRef.current.getTranslate() - 800,
            300
        );
    };

    const scrollPrev = () => {
        swiperRef.current?.translateTo(
            swiperRef.current.getTranslate() + 800,
            300
        );
    };


    return (
        <div className={[style.swiperWrapper, className].join(' ')}>
            <button className={style.prev} onClick={scrollPrev} disabled={isBeginning}>{'<'}</button>

            <SwiperRoot
                onReachBeginning={() => setIsBeginning(true)}
                onReachEnd={() => setIsEnd(true)}
                onFromEdge={() => {
                    setIsBeginning(false);
                    setIsEnd(false);
                }}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                modules={[FreeMode, Navigation]}
                slidesPerView="auto"
                spaceBetween={80}
                watchOverflow
                freeMode={{
                    enabled: true,
                    sticky: true,
                    momentumBounce: false
                }}
                navigation={{
                    prevEl: `.${style.prev}`,
                    nextEl: `.${style.next}`,
                }}
                className={style.swiperList}
            >
                {items.map(({title, description}) => (
                    <SwiperSlide key={title} className={style.slide}>
                        <div className={style.swiperItem}>
                            <p className={style.title}>{title}</p>
                            <p className={style.description}>{description}</p>
                        </div>
                    </SwiperSlide>
                ))}
            </SwiperRoot>

            <button className={style.next} onClick={scrollNext} disabled={isEnd}>{'>'}</button>
        </div>
    );
};

export default Swiper;
