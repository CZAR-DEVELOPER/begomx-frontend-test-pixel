import type {ReactNode} from 'react';
import './cardStyle.css';

interface CardComponentProps{
    children?: ReactNode;
    className?: string;
}

function CardComponent({children, className}: CardComponentProps){
    return(
        <div className={`card flex flex-col text-white w-full min-h-50 ${className ?? ''}`}>
            {children}
        </div>
    );
}

export default CardComponent;