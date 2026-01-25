import type {ReactNode} from 'react';
import style from './index.module.scss'
import Header from "@/module/main/component/header";
import Circle from "@/module/main/component/circle";
import CounterDates from "@/module/main/component/counter-dates";
import BottomManagement from "@/module/main/component/bottom-management";
import VisualCircle from "@/module/main/component/circle/component/visual-circle";
import Swiper from "@/module/main/component/bottom-management/component/swiper";

const Main = (): ReactNode => {
    return (
        <div className={style.mainWrapper}>
            <div>
                <VisualCircle/>
                <div className={style.flex}>
                    <Header/>
                    <CounterDates/>
                </div>
                <Swiper className={style.swiper}/>

                <BottomManagement/>
                <Circle/>
            </div>
        </div>
    );
};

export default Main;
