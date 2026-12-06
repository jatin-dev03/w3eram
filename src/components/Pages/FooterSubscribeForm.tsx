"use client"

import { BASE_URL } from "@/util/api";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaArrowRightLong } from "react-icons/fa6";

export default function FooterSubscribeForm() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);
        setError(emailRegex.test(value) ? "" : "Invalid email format");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email || !emailRegex.test(email)) {
            setError("Invalid email format");
            return;
        }

        try {
            await axios.post(`${BASE_URL}subscription/`, { email });
            toast.success("Subscribed successfully");
            setEmail("");
            setError("");
        } catch (requestError: any) {
            toast.error(requestError?.response?.data?.email || "Something went wrong!");
        }
    };

    return (
        <div className="block sm:flex justify-between gap-4 w-full">
            <input
                name="email"
                value={email}
                onChange={handleChange}
                type="email"
                placeholder='Email Address'
                aria-invalid={error ? "true" : "false"}
                className='py-3 px-5 text-homegrey bg-white w-full rounded-lg border-none outline-hidden'
            />
            <button
                onClick={handleSubmit}
                className='flex items-center mt-4 sm:mt-0 h-[50px] justify-end px-8 text-white rounded-lg py-3 text-[18px] group bg-pinkdarker transition duration-300'
            >
                <span className='transition-transform duration-200 group-hover:-translate-x-2'>Subscribe</span>
                <FaArrowRightLong className='text-[20px] opacity-0 group-hover:opacity-100 transition duration-300 group-hover:translate-x-2' />
            </button>
        </div>
    );
}
