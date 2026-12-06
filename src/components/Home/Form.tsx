"use client";

import { getRecaptchaToken, warmRecaptcha } from "@/util/recaptcha";
import { Form, Input, message } from "antd";
import { useRouter } from "next/navigation";
import { useId, useRef } from "react";

export default function ContactForm() {
    const formId = useId();
  const formRef = useRef<any>(null);
    const router = useRouter();

    const handleSubmit = async (values: any) => {
        try {
            const token = await getRecaptchaToken();

            const fullPhoneNumber = `${values.phoneCode}${values.phoneNumber}`;

            if (values.phoneNumber.length !== 10) {
                message.error("Phone number must be exactly 10 digits!");
                return;
            }

            const response = await fetch(
                "https://api.hsforms.com/submissions/v3/integration/submit/20095080/eba66f02-7161-451a-95bd-d4d8a30f0a13",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        fields: [
                            { name: "firstname", value: values.name },
                            { name: "email", value: values.email },
                            { name: "phone", value: fullPhoneNumber },
                            { name: "website", value: values.website },
                            { name: "recaptcha_token", value: token },
                        ],
                    }),
                }
            );

            if (response.ok) {
                message.success("Form submitted successfully!");
                formRef.current.resetFields();
                router.push("/thank-you");
            } else {
                message.error("Failed to submit form. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            message.error("An unexpected error occurred. Please try again.");
        }
    };

    return (
        <div className=" contact-form-wrapper md:bg-[url('/blog/w3era-form-background.webp')] bg-[url('/blog/w3era-form-background1.webp')] rounded-xl w-full px-10 2xl:px-14 py-4 bg-center bg-no-repeat bg-cover">
            <p className="text-white text-[24px] text-start 2xl:text-[28px] pb-5 font-semibold">Not sure which strategy is best for your business?</p>
            <span className="text-white text-[16px]">Let’s build a custom plan for you!</span>
            <Form name={"home-contact-" + formId}
                ref={formRef}
                layout="vertical"
                onFinish={handleSubmit}
                onFocusCapture={warmRecaptcha}
                onMouseEnter={warmRecaptcha}
                onTouchStartCapture={warmRecaptcha}
            >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                <Form.Item
                    // label="Full Name"
                    name="name"
                    rules={[{ required: true, message: "Please enter your name" }, { pattern: /^[A-Za-z\s]+$/, message: "Only alphabets are allowed" },
                    ]}
                >
                    <Input placeholder="Enter your full name" />
                </Form.Item>
                <Form.Item
                    // label="Email"
                    name="email"
                    rules={[
                        { required: true, message: "Please enter your email" },
                        { type: "email", message: "Enter a valid email" },

                    ]}
                    className="md:ms-1"
                >
                    <Input placeholder="Enter your email" />
                </Form.Item>
                <Form.Item
                    // label="Phone Number"
                    name="phoneNumber"
                    rules={[
                        { required: true, message: "Please enter your phone number" },
                        { len: 10, message: "Phone number must be 10 digits" },
                    ]}
                >
                    <Input type="number"
                         id="phoneNumberPrimary"
                         placeholder="Enter your phone number"
                             aria-label="Phone number" />
                         
                </Form.Item>
                <Form.Item
                            name="website"
                            rules={[
                                { required: true, message: "Please enter your website" },
                                {
                                    pattern: /^(https?:\/\/)/,
                                    message: 'URL must start with http:// or https://'
                                }
                            ]}
                            className="md:ms-1"
                        >
                            <Input placeholder="Enter your website URL" />
                        </Form.Item>
                <Form.Item>
                    <button className="w-full bg-pink  rounded-full border border-white text-white py-2 text-[16px] font-semibold">
                        Get A Quote
                    </button>
                </Form.Item>
                </div>
            </Form>
            {/* <div className="text-white mx-auto text-center text-[16px]">*We will get back to you within 3 days</div> */}
           <style jsx>{`
            :global(.contact-form-wrapper .ant-form-item-explain-error) {
                font-weight: 600;
            }
            `}</style>
        </div>
    );
}
