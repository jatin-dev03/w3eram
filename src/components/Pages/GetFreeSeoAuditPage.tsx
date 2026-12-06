"use client";

import { getRecaptchaToken, warmRecaptcha } from "@/util/recaptcha";
import { Button, Form, Input, Select, message } from "antd";
import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";

const { Option } = Select;

export default function FloatingContactForm({ url, initialWebsite }: any) {
  const formId = useId();
  const formRef = useRef<any>(null);
  const router = useRouter();
  const [visible, setVisible] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values: any) => {
    setSubmitting(true);

    try {
      const token = await getRecaptchaToken();

      const fullPhone = `${values.phoneCode}${values.phoneNumber}`;

      if (values.phoneNumber.length !== 10) {
        message.error("Phone number must be exactly 10 digits!");
        return;
      }

      const response = await fetch(
        "https://api.hsforms.com/submissions/v3/integration/submit/20095080/da377d09-b029-4fc4-9509-3cbc37a39d34",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields: [
              { name: "firstname", value: values.firstName },
              { name: "lastname", value: values.lastName },
              { name: "email", value: values.email },
              { name: "phone", value: fullPhone },
              { name: "website", value: values.website },
              { name: "recaptcha_token", value: token },
            ],
          }),
        }
      );

      if (response.ok) {
        message.success(
          "Thank you for submitting your website SEO audit request. " +
            "Your report will be delivered to your email within 24 hours." +
            "Now you can enjoy our free seo tool",
          9
        );
        formRef.current.resetFields();
        setTimeout(() => {
          router.push(url || "https://wranker.com/");
        }, 9000);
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

  if (!visible) return null;

  return (


          <Form name={"seo-audit-" + formId}
            ref={formRef}
            layout="vertical"
            onFinish={handleSubmit}
            onFocusCapture={warmRecaptcha}
            onMouseEnter={warmRecaptcha}
            onTouchStartCapture={warmRecaptcha}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Form.Item
                name="firstName"
                label="First Name"
                rules={[
                  { required: true, message: "Please enter your first name" },
                  {
                    pattern: /^[A-Za-z\s]+$/,
                    message: "Only alphabets are allowed",
                  },
                ]}
              >
                <Input placeholder="Enter your first name" />
              </Form.Item>

              <Form.Item
                name="lastName"
                label="Last Name"
                rules={[
                  { required: true, message: "Please enter your last name" },
                  {
                    pattern: /^[A-Za-z\s]+$/,
                    message: "Only alphabets are allowed",
                  },
                ]}
              >
                <Input placeholder="Enter your last name" />
              </Form.Item>
            </div>

            <Form.Item label="Phone Number" required>
              <div className="grid grid-cols-2 gap-2">
                <Form.Item
                  name="phoneCode"
                  noStyle
                  rules={[{ required: true, message: "Required" }]}
                  initialValue="+91"
                >
                  <Select showSearch placeholder="Select code" optionFilterProp="children">
                    <Option value="+1">+1 (United States/Canada)</Option>
                    <Option value="+44">+44 (United Kingdom)</Option>
                    <Option value="+91">+91 (India)</Option>
                    <Option value="+61">+61 (Australia)</Option>
                    <Option value="+81">+81 (Japan)</Option>
                    <Option value="+49">+49 (Germany)</Option>
                    <Option value="+33">+33 (France)</Option>
                    <Option value="+86">+86 (China)</Option>
                    <Option value="+7">+7 (Russia)</Option>
                    <Option value="+39">+39 (Italy)</Option>
                    <Option value="+34">+34 (Spain)</Option>
                    <Option value="+971">+971 (UAE)</Option>
                    <Option value="+880">+880 (Bangladesh)</Option>
                    <Option value="+92">+92 (Pakistan)</Option>
                    <Option value="+93">+93 (Afghanistan)</Option>
                    <Option value="+94">+94 (Sri Lanka)</Option>
                    <Option value="+62">+62 (Indonesia)</Option>
                    <Option value="+63">+63 (Philippines)</Option>
                    <Option value="+82">+82 (South Korea)</Option>
                    <Option value="+66">+66 (Thailand)</Option>
                    <Option value="+60">+60 (Malaysia)</Option>
                    <Option value="+65">+65 (Singapore)</Option>
                    <Option value="+55">+55 (Brazil)</Option>
                    <Option value="+52">+52 (Mexico)</Option>
                    <Option value="+27">+27 (South Africa)</Option>
                    <Option value="+31">+31 (Netherlands)</Option>
                    <Option value="+46">+46 (Sweden)</Option>
                    <Option value="+41">+41 (Switzerland)</Option>
                    <Option value="+234">+234 (Nigeria)</Option>
                    <Option value="+20">+20 (Egypt)</Option>
                    <Option value="+90">+90 (Turkey)</Option>
                  </Select>
                </Form.Item>

                <Form.Item
                  name="phoneNumber"
                  noStyle
                  className="col-span-2"
                  rules={[
                    {
                      required: true,
                      message: "Please enter your phone number!",
                    },
                    {
                      pattern: /^[0-9]{10}$/,
                      message: "Must be 10 digits",
                    },
                  ]}
                >
                  <Input placeholder="Enter phone number" type="number" />
                </Form.Item>
              </div>
            </Form.Item>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Form.Item
                name="email"
                label="Email Address"
                rules={[
                  { required: true, type: "email", message: "Enter a valid email" },
                ]}
              >
                <Input placeholder="Enter your email" />
              </Form.Item>

              <Form.Item
                name="website"
                label="Website URL"
                initialValue={initialWebsite || ""}
                rules={[
                  { required: true, message: "Please enter your website URL" },
                  {
                    type: "url",
                    message: "URL must start with http:// or https://",
                  },
                ]}
              >
                <Input placeholder="https://example.com" />
              </Form.Item>
            </div>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={submitting}
                disabled={submitting}
                className="  bg-pink rounded-full text-center border border-white text-white py-4 px-6 text-[16px] font-semibold hover:bg-pink! hover:border-white! hover:text-white!"
              >
                Get A Free Seo Audit
              </Button>
            </Form.Item>
          </Form>
          

  );
}
