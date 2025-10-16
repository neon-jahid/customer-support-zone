import React, { use } from 'react';
import Ticket from './Ticket';

function AllTicket({ TicketData }) {
    const Tickets = use(TicketData);

    return (
        <>
            <h2 className='text-left'>Customer Ticket</h2>
            <div className='flex'>
                <div className='grid grid-cols-2 gap-4 w-[70%]'>
                    {Tickets.map((ticket) => (
                        <Ticket ticket={ticket} />
                    ))}
                </div>
                <div>
                    <div>
                        <h2>Task Status</h2>
                        <p>Seletc a ticket to add to Task Status</p>
                    </div>
                    <div>
                        <h2>Resolved Status</h2>
                        <p>No resolved tasks yet</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AllTicket;
