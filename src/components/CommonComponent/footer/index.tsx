
"use client";

import FooterPage from '@/components/Pages/FooterPage'
import { Useapi } from '@/helpers/apiContext';

const Footer = () => {
    const { basic_details } = Useapi();

    return (
        <FooterPage basic_details={basic_details}/>
    )
}

export default Footer
