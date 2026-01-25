import {useDispatch, useSelector} from "react-redux";
import type {RootState} from "@/store/core";
import {formatToStartZero} from "@/utils/format-to-start-zero";
import {changeStage} from "@/module/main/slice";
import {emitter} from "@/common/emitter";
import {CaretLeftIcon, CaretRightIcon} from "@phosphor-icons/react";
import {type ReactNode, useState} from "react";
import style from './index.module.scss'

const ManagementCounterDates = (): ReactNode => {
    const items = useSelector((state: RootState) => state.counter.stagesItems);
    const currentStage = useSelector((state: RootState) => state.counter.stage);
    const dispatch = useDispatch();

    const [isDisabled, setIsDisabled] = useState(false);

    const disableForSecond = () => {
        setIsDisabled(true);
        setTimeout(() => setIsDisabled(false), 1000);
    };

    const handleBack = () => {
        if (isDisabled || currentStage === 0) return;

        disableForSecond();
        emitter.emit("handle-click", {index: currentStage - 1, prev: currentStage});
        dispatch(changeStage(currentStage - 1));
    };

    const handleNext = () => {
        if (isDisabled || currentStage === items.length - 1) return;

        disableForSecond();
        emitter.emit("handle-click", {index: currentStage + 1, prev: currentStage});
        dispatch(changeStage(currentStage + 1));
    };

    return (
        <div className={style.managementCounterDates}>
            <p>
                {formatToStartZero(currentStage + 1)}/
                {formatToStartZero(items.length)}
            </p>
            <div>
                <button
                    onClick={handleBack}
                    disabled={isDisabled || currentStage === 0}
                >
                    <CaretLeftIcon size={16}/>
                </button>
                <button
                    onClick={handleNext}
                    disabled={isDisabled || currentStage === items.length - 1}
                >
                    <CaretRightIcon size={16}/>

                </button>
            </div>
        </div>
    );
};

export default ManagementCounterDates;
