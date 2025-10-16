import React from 'react';
import './Hero.css';

function Hero() {
    return (
        <div className='flex justify-evenly my-28'>
            <div className='w-[708px] h-[250px] color1 common'>
                <p className=''>In progress</p>
                <p className='commonCount'>count</p>
            </div>
            <div className='w-[708px] h-[250px] color2 common'>
                <p>Resolve</p>
                <p className='commonCount'>count</p>
            </div>
        </div>
    );
}

export default Hero;
