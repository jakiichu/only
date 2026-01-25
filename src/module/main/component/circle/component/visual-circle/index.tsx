import type {ReactNode} from 'react';
import style from './index.module.scss'
import mainStyle from '../../index.module.scss'

const VisualCircle = (): ReactNode => {
    return (
        <div className={[style.visualCircle, mainStyle.circle].join(' ')}/>
    );
};

export default VisualCircle;
