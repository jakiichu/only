import type {ReactNode} from 'react';
import type {IPaginationProps} from "./interface.ts";
import style from './index.module.scss'

const Pagination = ({className, paginationMaxItem, currentItem = 0, onClick}: IPaginationProps): ReactNode => {

    const handleClick = (index: number) => () => onClick(index)

    return (
        <div className={[style.paginationWrapper, className].join(' ')}>
            {Array.from({length: paginationMaxItem}).map((_, index) => <button
                className={style.paginationItem}
                aria-checked={currentItem === index}
                onClick={handleClick(index)}>
                <div/>
            </button>)}
        </div>
    );
};

export default Pagination;
