import React from 'react';

function Ticket({ ticket }) {
    return (
        <div className=''>
            <div className='w-[513px] h-[148px] bg-white col-span-2 p-4 rounded-2xl'>
                <div className=''>
                    <div className='flex justify-between my-4'>
                        <h2 className='text-[18px] '>{ticket.title}</h2>
                        <span className='text-[18px] bg-green-400 rounded-4xl px-2'> {ticket.status}</span>
                    </div>

                    <span className='my-2'>{ticket.description}</span>

                    <div className='flex flex-1 my-4 justify-between'>
                        <div>
                            <span className='mx-4'>#{ticket.id}</span>
                            <span className='uppercase'>{ticket.priority}</span>
                        </div>
                        <div className=''>
                            <span className='mx-4'>{ticket.customer}</span>
                            <sapn>📅{ticket.createdAt}</sapn>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Ticket;
