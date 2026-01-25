import type {ReactNode} from 'react';
import style from './index.module.scss'

const Header = (): ReactNode => {
    return (
        <h1 className={style.header}>
            Исторические
            даты
        </h1>
    );
};

export default Header;
