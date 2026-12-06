"use client"
import Button from "@/components/CommonComponent/button"
import PhoneCodeSelect from "@/components/CommonComponent/PhoneCodeSelect"
import { getRecaptchaToken, warmRecaptcha } from "@/util/recaptcha"
import { Form, Input, Select, message } from "antd"
import Image from "next/image"
import { useId, useEffect, useRef, useState } from "react"
// import countryList from "world-countries-capitals"; // You can use an API or static data
import { useRouter } from "next/navigation"
import { FaArrowRightLong } from "react-icons/fa6"
const Footerbanner = () => {
  const formId = useId();
  const formRef = useRef<any>(null)
  const router = useRouter() 
  const handleSubmit = async (values: any) => {
    try {
      const token = await getRecaptchaToken()
      const fullPhoneNumber = `${values.phoneCode}${values.phoneNumber}`
      if (values.phoneNumber.length !== 10) {
        message.error("Phone number must be exactly 10 digits!")
        return
      }
      const response = await fetch(
        "https://api.hsforms.com/submissions/v3/integration/submit/20095080/2a841ab2-9b37-41a6-a33e-6e1321aa9bff",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fields: [
              { name: "firstname", value: values.firstname },
              { name: "country", value: values.country },
              { name: "email", value: values.email },
              { name: "phone", value: fullPhoneNumber },
              { name: "lastname", value: values.lastname },
              {
                name: "monthly_spent_budget_for_digital_marketing",
                value: values.monthly_spent_budget_for_digital_marketing,
              },
              { name: "website", value: values.website },
              { name: "message", value: values.message },
              { name: "recaptcha_token", value: token },
            ],
          }),
        },
      )
      if (response.ok) {
        message.success("Form submitted successfully!")
        formRef.current.resetFields()
        router.push("/thank-you")
      } else {
        // console.error("Error submitting form:", errorData)
        message.error("Failed to submit form. Please try again.")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      message.error("An unexpected error occurred. Please try again.")
    }
  }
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
  ]
  const images = [
    "/footer/footer1.webp",
    "/footer/footer2.webp",
    "/footer/footer3.webp",
    "/footer/footer4.webp",
    "/footer/footer5.webp",
  ]
  // Calculate the current week number of the year
  const getWeekNumber = () => {
    const currentDate = new Date()
    const startOfYear = new Date(currentDate.getFullYear(), 0, 1)
    const days = Math.floor((currentDate.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000))
    return Math.ceil((days + startOfYear.getDay() + 1) / 7)
  }
  // Get the current week number
  const weekNumber = getWeekNumber()
  // Calculate the image index based on the week number
  const imageIndex = (weekNumber - 1) % images.length
  return (
    <div className="w-full">
      <div className="w-full mx-auto rounded-2xl pt-12 bg-lightblue bg-cover bg-center">
        <div className="w-full relative shadow rounded-2xl xl:w-[95%] 2xl:w-[75%] mx-auto bg-white flex flex-col md:flex-row justify-between items-stretch overflow-hidden">
          <div className="bg-white md:w-[80%] flex-col flex text-center md:text-left px-4 sm:px-12 py-10 md:py-8">
            <p className="text-homeblack font-semibold my-3 mb-5 lg:leading-[45px] text-[24px] lg:text-[34px]">
              Discover How We Can Help Your Business Grow.
            </p>
            <Form name={"footer-contact-" + formId}
              ref={formRef}
              layout="vertical"
              onFinish={handleSubmit}
              onFocusCapture={warmRecaptcha}
              onMouseEnter={warmRecaptcha}
              onTouchStartCapture={warmRecaptcha}
              className="mx-auto  w-full"
            >
              {/* First Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Form.Item
                  name="firstname"
                  label="First Name"
                  rules={[{ required: true, message: "Please enter your First name!" }, { pattern: /^[A-Za-z\s]+$/, message: "Only alphabets are allowed!" }]}
                  className="w-full">
                  <Input
                    placeholder="E.g., John’s Coffee Shop"
                    className="rounded-lg border-gray-300  shadow-xs focus:ring-primary focus:border-primary"
                  />
                </Form.Item>
                <Form.Item
                  name="lastname"
                  label="Last Name"
                  rules={[{ required: true, message: "Please enter your last name!" }, { pattern: /^[A-Za-z\s]+$/, message: "Only alphabets are allowed!" }]}
                >
                  <Input placeholder="Enter last Name" />
                </Form.Item>
              </div>
              {/* Second Row */}
              <div className="grid grid-cols-1 -mt-3 md:grid-cols-2 gap-3">
                <Form.Item
                  name="email"
                  label="Email Address"
                  rules={[{ required: true, type: "email", message: "Please enter a valid email!" }]}
                >
                  <Input placeholder="E.g., john@doe.com" />
                </Form.Item>
                <Form.Item
                  name="monthly_spent_budget_for_digital_marketing"
                  label="Monthly Budget for Search Marketing"
                  rules={[{ required: true, message: "Please enter your budget!" }, { pattern: /^[0-9]+$/, message: "Only numbers are allowed!" },
                  ]}
                >
                  <Input placeholder="E.g., $250" />
                </Form.Item>
              </div>
              <div className="grid grid-cols-1 -mt-3 md:grid-cols-2 gap-3">
                <Form.Item
                  name="country"
                  label="Country/Region"
                  rules={[{ required: true, message: "Please enter your Country" }]}
                >
                  <Input placeholder="E.g., India" />
                </Form.Item>
                <Form.Item
                  name="website"
                  label="Website URL"
                  rules={[
                    { required: true, message: "Please enter your Website URL!" },
                    {
                      pattern: /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+)\.([a-zA-Z]{2,})(\/.*)?$/,
                      message: "Please enter a valid URL!"
                    }
                  ]}
                  className="w-full"
                >
                  <Input
                    placeholder="Enter your website URL (e.g., https://example.com)"
                    className="rounded-lg border-gray-300 shadow-xs focus:ring-primary focus:border-primary"
                  />
                </Form.Item>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Form.Item
                  name="phoneCode"
                  label="Phone Code"
                  rules={[{ required: true, message: "Please select a phone code!" }]}
                >
                  <PhoneCodeSelect
                    placeholder="Select phone code"
                    aria-label="Select phone code"
                  >
                    {countryData.map((country) => (
                      <Select.Option key={country.code} value={country.code}>
                        {country.name} {country.code}
                      </Select.Option>
                    ))}
                  </PhoneCodeSelect>
                </Form.Item>
                <Form.Item
                  name="phoneNumber"
                  label="Phone Number"
                  rules={[
                    { required: true, message: "Please enter your phone number!" },
                    { pattern: /^\d+$/, message: "Phone number must contain only digits!" },
                  ]}
                >
                  <Input
                    placeholder="Enter phone number"
                    aria-label="Enter phone number"
                  />
                </Form.Item>
              </div>
              {/* Message Field */}
              <Form.Item
                name="message"
                label="Message"
                className="-mt-3"
                rules={[{ required: true, message: "Please enter your Message" }]}
              >
                <Input.TextArea placeholder="Enter your message" rows={3} />
              </Form.Item>
              {/* Submit Button */}
              <Form.Item className="mt-3">
                <Button
                  type="primary"
                  htmlType="submit"
                  className="bg-red-500 hover:bg-red-600"
                  content="Request Quote"
                ></Button>
              </Form.Item>
            </Form>
            {/* <HubspotForm  portalId="20095080" formId={"2a841ab2-9b37-41a6-a33e-6e1321aa9bff"} region={'na1'}/> */}
          </div>
          <div className="hidden md:block md:w-[45%] relative self-stretch overflow-hidden">
            <Image
              src={images[imageIndex] || "/placeholder.svg"}
              alt="w3era"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 45vw, 40vw"
            />
          </div>
        </div>
      </div>
      <div className="w-full bg-blue mt-[-400px] min-h-[450px]"></div>
    </div>
  )
}
export default Footerbanner

