import {type ReactNode} from "react";
import style from "./index.module.scss";
import Swiper from "./component/swiper";
import ManagementCounterDates from "./component/management-counter-dates";
import Pagination from "./component/pagination";
import {useDispatch, useSelector} from "react-redux";
import type {RootState} from "@/store/core.ts";
import {changeStage} from "@/module/main/slice";

const BottomManagement = (): ReactNode => {
    const stage = useSelector((state: RootState) => state.counter.stage)
    const length = useSelector((state: RootState) => state.counter.stagesItems.length)
    const dispatch = useDispatch();
    const handleClick = (index: number) => {
        dispatch(changeStage(index));
    }

    return (
        <div className={style.bottomManagement}>
            <div className={style.bottomMediaFlex}>
                <ManagementCounterDates/>
                <Pagination className={style.pagination}
                            onClick={handleClick}
                            paginationMaxItem={length}
                            currentItem={stage}/>
            </div>
            <Swiper className={style.swiper}/>
        </div>
    );
};

export default BottomManagement;
