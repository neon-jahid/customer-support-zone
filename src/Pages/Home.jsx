import React, { Suspense } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AllTicket from '../components/AllTicket';
import './Home.css';

function Home() {
    const TicketData = fetch('./Data.json').then((res) => res.json());
    console.log(TicketData);

    return (
        <div className='w-[90%] m-auto'>
            <Navbar />
            <div className='bg'>
                <Suspense fallback={'Chill bro, its coming😁'}>
                    <Hero TicketData={TicketData} />
                    <AllTicket TicketData={TicketData} />
                </Suspense>
            </div>
        </div>
    );
}

export default Home;
