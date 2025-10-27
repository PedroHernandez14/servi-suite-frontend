import React, {Fragment} from 'react';
import { CardProps } from "@/app/_components/types";

const Card = ({ title, weight, height, color, body, hasButtons, buttons }: CardProps ) => {
    return (
        <section className={`flex flex-col ${weight} ${height} ${color} rounded-xl shadow shadow-2xl divide-y divide-light-gray`}>

            <div className={'flex h-1/6 justify-start items-center p-4'}>
                <span className={'font-medium text-lg'}>
                    {title}
                </span>

            </div>
            <div className={'flex h-4/6 rounded-xl'}>
                <div className={'h-full w-full rounded-xl shadow shadow-xl bg-white-gray border-t border-b  border-light-gray'}>
                    {body}
                </div>
            </div>

            <div className={'grid grid-cols-5 gap-2 bg-white rounded-b-xl justify-items-end h-1/6 p-1'}>
                {hasButtons ? <Fragment>
                    {buttons}
                </Fragment> : <Fragment></Fragment>}
            </div>

        </section>
    );
};

export default Card;