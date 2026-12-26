import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Banner = () => {
    return (
        <div className='flex justify-between bg-[#15171D] items-center m-6 p-15 rounded-2xl outline-1 outline-[#222630]'>
            <div className='grid gap-6'>
                <div className='font-body font-semibold text-lime-400'>
                    WORKOUT LIBRARY
                </div>
                    <h2 className='font-heading font-extrabold text-7xl'>
                        TRAIN WITH INTENE. LOG<br />
                        EVERY SET.
                    </h2>
                    <p className='font-body text-[#9CA3AF]'>
                        FitLog is a dark, no-nonsense gym companion: pick a lift, lock it<br />
                        into today's plan, and watch the week's work add up.
                    </p>
                    <button className='justify-self-start bg-lime-400
                    text-[#0b0c0e] font-semibold h-12 w-55 rounded-sm'><Link href={'/'}></Link>BROWSE WORKOUTS</button>
            </div>
            <div>
                <Image src={'/banner.png'} width={300} height={300} alt="FitLog Banner" />
            </div>
        </div>
    );
};

export default Banner;