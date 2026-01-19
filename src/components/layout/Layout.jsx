import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { StickyMobileBar } from './StickyMobileBar';
import { Outlet } from 'react-router-dom';
import { ChatWidget } from '../chat/ChatWidget';

export const Layout = () => {
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />
            <StickyMobileBar />
            <ChatWidget />
        </>
    );
};
