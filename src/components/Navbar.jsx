import React from 'react';
import Button from './Button';

function Navbar() {
    return (
        <div className='flex flex-1  py-4 items-center'>
            <div className='flex-1'>
                <h2 className='font-semibold text-2xl '>CS-Ticket System</h2>
            </div>
            <div className='flex justify-evenly  items-center'>
                <ul className='flex gap-8'>
                    <li>Home</li>
                    <li>FAQ</li>
                    <li>ChangeLog</li>
                    <li>Blog</li>
                    <li>Download</li>
                    <li>Contact</li>
                </ul>
                <Button />
            </div>
        </div>
    );
}

export default Navbar;
