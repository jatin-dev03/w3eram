"use client";
import { getRecaptchaToken, warmRecaptcha } from "@/util/recaptcha";
import { Button, Form, Input, message, Select } from "antd";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const { Option } = Select;

export default function WriteForUsForm() {
  const formRef = useRef<any>(null);
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values: any) => {
    setSubmitting(true);

    try {
      const token = await getRecaptchaToken();

      const fullPhoneNumber = `${values.phoneCode}${values.phoneNumber}`;
      const response = await fetch("https://api.hsforms.com/submissions/v3/integration/submit/20095080/0d4591b5-5bc6-405a-8ddf-76c5bb3a6b0c", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [
            { name: "0-1/firstname", value: values.firstname },
            { name: "0-1/lastname", value: values.lastname },
            { name: "0-1/email", value: values.email },
            { name: "0-1/phone", value: fullPhoneNumber },
            { name: "0-1/country", value: values.country },
            { name: "0-1/city", value: values.topic },
            { name: "recaptcha_token", value: token },
          ],
        }),
      });
      if (response.ok) {
        message.success(
          "Thank you for your submission! We'll review your information and get back to you soon.",
          5
        );
        formRef.current.resetFields();
       setTimeout(() => {
          router.push("/thank-you-content-writing");
        }, 5000);
      } else {
        message.error("Failed to submit form. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      message.error("An unexpected error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  const countryData = [
    { name: "India", code: "+91" },
    { name: "United States", code: "+1" },
    { name: "United Kingdom", code: "+44" },
    { name: "Canada", code: "+1" },
    { name: "Australia", code: "+61" },
    { name: "Germany", code: "+49" },
    { name: "France", code: "+33" },
    { name: "China", code: "+86" },
    { name: "Japan", code: "+81" },
    { name: "Brazil", code: "+55" },
    { name: "Mexico", code: "+52" },
    { name: "South Africa", code: "+27" },
    { name: "Russia", code: "+7" },
    { name: "Italy", code: "+39" },
    { name: "Spain", code: "+34" },
    { name: "Netherlands", code: "+31" },
    { name: "Sweden", code: "+46" },
    { name: "Switzerland", code: "+41" },
    { name: "United Arab Emirates", code: "+971" },
    { name: "Saudi Arabia", code: "+966" },
    { name: "South Korea", code: "+82" },
    { name: "New Zealand", code: "+64" },
    { name: "Malaysia", code: "+60" },
    { name: "Singapore", code: "+65" },
  ];

  return (
    <div className="contact-form-wrapper bg-[url('/blog/form-bg.webp')] w-full bg-white rounded-xl p-5 2xl:p-10 py-14 bg-center bg-no-repeat bg-cover shadow-xl sticky top-16">
      <p className="text-white text-[24px] text-center 2xl:text-[28px] pb-5 font-semibold">
        Write for Us
      </p>
      <span className="text-white text-[16px] block text-center pb-4">
        Share your expertise with our audience
      </span>

      <Form
        ref={formRef}
        layout="vertical"
        onFinish={handleSubmit}
        onFocusCapture={warmRecaptcha}
        onMouseEnter={warmRecaptcha}
        onTouchStartCapture={warmRecaptcha}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
          <Form.Item
            name="firstname"
            // label="First Name"
            rules={[
              { required: true, message: "Please enter your first name" },
              {
                pattern: /^[A-Za-z\s]+$/,
                message: "Only alphabets are allowed",
              },
            ]}
          >
            <Input placeholder="First Name" />
          </Form.Item>

          <Form.Item
            name="lastname"
            // label="Last Name"
            rules={[
              { required: true, message: "Please enter your last name" },
              {
                pattern: /^[A-Za-z\s]+$/,
                message: "Only alphabets are allowed",
              },
            ]}
          >
            <Input placeholder="Last Name" />
          </Form.Item>
        </div>

        <Form.Item
          name="email"
          // label="Email"
          rules={[
            { required: true, message: "Please enter your email" },
            { type: "email", message: "Enter a valid email" },
          ]}
        >
          <Input placeholder="Your Email" />
        </Form.Item>

        <div className="grid grid-cols-2 gap-2 md:gap-4">
          <Form.Item
            name="phoneCode"
            // label="Phone Code"
            rules={[{ required: false, message: "Please select phone code" }]}
          >
            <Select placeholder="Select code">
              {countryData.map((country) => (
                <Option key={country.code} value={country.code}>
                  {country.name} ({country.code})
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="phoneNumber"
            // label="Phone Number"
            rules={[
              { required: false, message: "Please enter phone number" },
              { pattern: /^\d{10}$/, message: "Must be 10 digits" },
            ]}
          >
            <Input placeholder="Phone Number" />
          </Form.Item>
        </div>

        <Form.Item
          name="country"
          // label="Country"
          rules={[{ required: true, message: "Please enter your country" }]}
        >
          <Input placeholder="Your Country" />
        </Form.Item>

        <Form.Item
          name="topic"
          // label="Field of Interest"
          rules={[{ required: true, message: "Please select your field of interest" }]}
        >
          <Select placeholder="Select Field of Interest">
            <Option value="SEO">SEO</Option>
            <Option value="Google Ads">Google Ads</Option>
            <Option value="Performance Marketing">Performance Marketing</Option>
            <Option value="Meta Ads">Meta Ads</Option>
            <Option value="Social Media Marketing">
              Social Media Marketing
            </Option>
            <Option value="E-commerce Marketing">E-commerce Marketing</Option>
            <Option value="Digital Marketing With AI">
              Digital Marketing With AI
            </Option>
            <Option value="Digital Marketing">Digital Marketing</Option>
            <Option value="Growth Marketing">Growth Marketing</Option>
            <Option value="Lead Generation">Lead Generation</Option>
            <Option value="B2B SaaS Marketing">B2B SaaS Marketing</Option>
            <Option value="Content Writing">Content Writing</Option>
            <Option value="Copywriting">Copywriting</Option>
            <Option value="Marketing Automation">Marketing Automation</Option>
            <Option value="Website Design & Development">
              Website Design & Development
            </Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={submitting}
            disabled={submitting}
            className="w-full bg-pink rounded-full border border-white text-white py-2 text-[16px] font-semibold hover:bg-pink! hover:border-white! hover:text-white!"
          >
            Submit Your Information
          </Button>
        </Form.Item>
      </Form>
      <style jsx>{`
        :global(.contact-form-wrapper .ant-form-item-explain-error) {
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
