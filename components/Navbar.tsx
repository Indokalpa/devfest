'use client'
import React from 'react'

import Link from "next/link";
import Image from "next/image";
import posthog from 'posthog-js';

const Navbar = () => {
    return (
        <header>
            <nav>
                <Link href="/" className="logo">
                    <Image src="/icons/logo.png"
                    alt="logo" width={24} height={24} />
                    <p>DevFest</p>
                </Link>

                <ul>
                    <Link href="/" onClick={() => posthog.capture('navbar_link_clicked', { link: 'Home' })}>Home</Link>
                    <Link href="/" onClick={() => posthog.capture('navbar_link_clicked', { link: 'Events' })}>Events</Link>
                    <Link href="/" onClick={() => posthog.capture('navbar_link_clicked', { link: 'Create Events' })}>Create Events</Link>
                </ul>
            </nav>
        </header>
    )
}
export default Navbar
