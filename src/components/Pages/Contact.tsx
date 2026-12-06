"use client"
import { Useapi } from '@/helpers/apiContext';
import Image from 'next/image';
import { useCallback, useState } from 'react';
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import { MdCall } from "react-icons/md";

import Button from '@/components/CommonComponent/button';
import { Col, Form, Input, message, Row, Select } from 'antd';
import Autoplay from 'embla-carousel-autoplay';
import useEmblaCarousel from 'embla-carousel-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
const { Option } = Select


const Contact = ({ data }: any) => {
  const { basic_details } = Useapi();
  const router = useRouter()

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  );

  const handleNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const handlePrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);
  const handleSubmit = async (values: any) => {

// console.log('the data is ',values)
// console.log(fullPhoneNumber)
try {
      const fullPhoneNumber = `${values.phoneCode}${values.phoneNumber}`
      const response = await fetch(
        'https://api.hsforms.com/submissions/v3/integration/submit/20095080/1a55b499-b50e-4776-bfaa-90e9d8287b41',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fields: [
              { name: 'firstname', value: values.firstname },
              { name: 'lastname', value: values.lastname },
              { name: 'email', value: values.email },
              { name: "phone", value: fullPhoneNumber },         
              { name: 'select_services', value: values.select_services },
              { name: 'monthly_spent_budget_for_digital_marketing', value: values.monthly_spent_budget_for_digital_marketing },
              { name: 'message', value: values.message },
            ],
            context: {
              pageUri: window.location.href,
              pageName: 'Custom Form Page',
            },
          }),
        }
      );

      if (response.ok) {
        message.success('Form submitted successfully!');
        form.resetFields();
        router.push('/thank-you');
      } else {
        throw new Error('Error submitting the form.');
      }
    }
     catch (error) {
      // //console.error('Error submitting form:', error);
      message.error('Failed to submit form. Please try again.');
    }
  };
  const [form] = Form.useForm()
  const [isFormValid, setIsFormValid] = useState(false)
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
    <div>
      {
        <div>
          <div className="w-full bg-no-repeat bg-[url('/images/contactbanner.png')] ">
            <div className="w-full xl:w-[95%]  2xl:w-[80%]  px-4 mx-auto py-12 md:py-24 flex flex-wrap md:flex-nowrap justify-between gap-8 items-start">
              <div className=" relative  md:min-h-[600px] h-full">
                <div className="max-w-[543px]">
                  <h1 className="   text-white font-bold leading-[] mb-4 ">
                    {data?.contact_page[0]?.banner_title}</h1>
                  <p className="text-[18px] font-medium text-white">
                    {data?.contact_page[0]?.banner_subtitle}
                  </p>
                  <div className="flex mt-5 gap-2">
                    <a href={`tel:${basic_details?.basic_details[0]?.phonenumber}`}>
                      <span className="inline-block text-[18px] font-medium py-3 px-5 xl:w-[211px] bg-pink text-white rounded-lg">
                        Get a free Quote
                      </span>
                    </a>
                  </div>
                </div>
                <div className='absolute hidden md:flex gap-3 bottom-0 '>
                  {
                    data?.contact_image?.map((elem: any, index: any) => (
                      <Image src={elem?.image || ''} height={71} width={108} alt={elem?.image_alt} key={index}></Image>
                    ))
                  }
                </div>
              </div>
              <div className="w-[691px]  relative shadow-xl min-h-[740px] rounded-2xl bg-white">
                <div className="w-full bg-gray-200 text-center py-6 rounded-t-xl text-[22px] md:text-[28px] font-semibold">
                  STAY IN TOUCH WITH US
                </div>
                <Form
                  form={form}
                  onFinish={handleSubmit}
                  layout="vertical"
                  initialValues={{
                    firstname: '',
                    lastname: '',
                    email: '',
                    phone: '',
                    select_services: '',
                    monthly_spent_budget_for_digital_marketing: '',
                    message: '',
                  }}
                  onValuesChange={() => setIsFormValid(form.isFieldsTouched(true))}
                  className="px-8 py-6 pb-0 flex flex-col gap-0"
                >
                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item
                        label="First Name"
                        name="firstname"
                        rules={[{ required: true, message: 'Please input your first name!' }]}
                      >
                        <Input placeholder="First Name" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        label="Last Name"
                        name="lastname"
                        rules={[{ required: true, message: 'Please input your last name!' }]}
                      >
                        <Input placeholder="Last Name" />
                      </Form.Item>
                    </Col>
                  </Row>
                  
                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item
                        label="Email Address"
                        name="email"
                        rules={[{ required: true, type: 'email', message: 'Please input a valid email!' }]}
                      >
                        <Input placeholder="Email Address" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                    <Form.Item label="Phone Number" required>
                <div className="grid grid-cols-2 gap-2">
                  <Form.Item name="phoneCode" noStyle rules={[{ required: true, message: "Required" }]}> 
                    <Select placeholder="Code">
                      {countryData.map((country) => (
                        <Option key={country.code} value={country.code}>{country.name} ({country.code})</Option>
                      ))}
                    </Select>
                  </Form.Item>
                  <Form.Item name="phoneNumber" noStyle rules={[{ required: true, message: "Enter phone number!" }, { pattern: /^[0-9]{10,15}$/, message: "Phone number must be between 10 and 15 digits!" }]}> 
                    <Input placeholder="Enter phone number" maxLength={15} />
                  </Form.Item>
                </div>
              </Form.Item>
                    </Col>
                  </Row>
                  <Form.Item
                    label="Select Our Services"
                    name="select_services"
                    rules={[{ required: true, message: 'Please select a service!' }]}
                  >
                    <Select placeholder="Select a Service">
                      <Option value="Search Engine Optimization">Search Engine Optimization</Option>
                      <Option value="Google Ads">Google Ads</Option>
                      <Option value="Yahoo Ads">Yahoo Ads</Option>
                      <Option value="Facebook Ads">Facebook Ads</Option>
                      <Option value="LinkedIn Marketing">LinkedIn Marketing</Option>
                      <Option value="Instagram Growth Marketing">Instagram Growth Marketing</Option>
                      <Option value="Twitter Marketing">Twitter Marketing</Option>
                      <Option value="Pinterest Marketing">Pinterest Marketing</Option>
                      <Option value="Website Development">Website Development</Option>
                      <Option value="Content Writing">Content Writing</Option>
                      <Option value="Backlinks Creation">Backlinks Creation</Option>
                      <Option value="YouTube Marketing">YouTube Marketing</Option>
                      <Option value="GMB Listing & Optimization">GMB Listing & Optimization</Option>
                    </Select>
                  </Form.Item>
                  <Form.Item
                    label="Monthly Budget for Digital Marketing"
                    name="monthly_spent_budget_for_digital_marketing"
                    rules={[{ required: true, message: 'Please input your monthly budget!' }]}
                  >
                    <Input placeholder="E.g., $250" />
                  </Form.Item>
                  <Form.Item label="Message" name="message">
                    <Input.TextArea placeholder="Message" rows={4} />
                  </Form.Item>
                  <Form.Item>
                    <Button
                      htmlType="submit"
                      block
                      content='Submit'
                      disabled={!isFormValid} // Ensure form is valid and captcha is solved
                      className="mt-3 text-[18px] font-semibold h-12"
                    >
                      Submit
                    </Button>
                  </Form.Item>
                </Form>
                {/* <HubspotForm  portalId="20095080" formId={"1a55b499-b50e-4776-bfaa-90e9d8287b41"} region={'na1'} /> */}
              </div>
            </div>
          </div>
          <div className='w-full'>
            <div className='w-full xl:w-[95%]  2xl:w-[80%] mx-auto px-4'>
              <h2 className='text-center  mt-4  font-bold'>{data?.contact_page[0]?.card_title} </h2>
              <div className='bg-grey flex flex-wrap md:flex-nowrap mt-12 justify-between p-8 rounded-lg'>
                <div className='mb-5 md:mb-0'>
                  <p className=' text-[24px] lg:text-[32px] font-semibold mb-6'>Milestones Unboxed With Our Expertise
                  </p>
                  <Link href={'/get-a-free-quote'}>
                    <span className='inline-block bg-pink rounded-lg py-3 px-3 lg:px-6 text-white text-[18px] font-medium'>Talk To Our Expert</span>
                  </Link>
                </div>
    <div className="w-full lg:w-[892px] p-6 rounded-md bg-white relative overflow-hidden">
      <div className="" ref={emblaRef}>
        <div className=" flex ">
          {data?.card_scroll?.map((slide: any, index: number) => (
            <div
              key={index}
              className=" min-w-full mr-6 pb-3 "
            >
              <Image
                src={slide.image}
                height={71}
                width={108}
                alt={slide?.image_alt}
                className="transition-all duration-200"
              />
              <p className="text-[24px] text-homeblack font-medium mb-2">
                {slide.title}
              </p>
              <p className="text-[18px] p-0 text-textGrey leading-[21px] max-w-fit">
                {slide.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* External Arrows */}
      <div className="flex justify-end gap-3 absolute bottom-4 right-4">
        <FaArrowLeftLong
          onClick={handlePrev}
          className="text-[22px] cursor-pointer"
        />
        <FaArrowRightLong
          onClick={handleNext}
          className="text-[22px] text-pink cursor-pointer"
        />
      </div>
    </div>
              </div>
            </div>
          </div>
          <div className='w-full bg-white px-4 py-12 lg:py-16'>
            <div className='w-full mx-auto xl:w-[95%] 2xl:w-[80%] px-4'>
              <h2 className='text-center  font-bold'>
                {data?.contact_page[0]?.score_title}
              </h2>
              <div className='flex mt-6 md:mt-16 lg:flex-nowrap flex-wrap justify-center lg:justify-between'>
                <div className=' w-[200px]  lg:w-[344px] py-8 rounded-lg duration-200 group hover:shadow-xl border border-white hover:border hover:border-slate-200 flex flex-col justify-evenly items-center'>
                  <Image
                    src={'/images/contacticon.svg'}
                    height={32}
                    width={32}
                    alt='w3era contact image'
                    className='transition-all duration-200'
                  />
                  <p className='text-[38px] lg:text-[60px] font-medium'>7000+</p>
                  <p className='text-[19px] font-medium'>Projects</p>
                </div>
                <div className=' w-[200px] lg:w-[344px] py-8 rounded-lg duration-200 group hover:shadow-xl border border-white hover:border hover:border-slate-200 flex flex-col justify-evenly items-center'>
                  <Image
                    src={'/images/contacticon1.svg'}
                    height={32}
                    width={32}
                    alt='w3era contact image'
                    className='transition-all duration-200'
                  />
                  <p className='text-[38px] lg:text-[60px] font-medium'>700+</p>
                  <p className='text-[19px] font-medium'>Employees</p>
                </div>
                <div className=' w-[200px] lg:w-[344px] py-8 rounded-lg duration-200 group hover:shadow-xl border border-white hover:border hover:border-slate-200 flex flex-col justify-evenly items-center'>
                  <Image
                    src={'/images/contacticon2.svg'}
                    height={32}
                    width={32}
                    alt='w3era contact image'
                    className='transition-all duration-200'
                  />
                  <p className='text-[38px] lg:text-[60px] font-medium'>67+</p>
                  <p className='text-[19px] font-medium'>Countries</p>
                </div>
                <div className=' w-[200px] lg:w-[344px] py-8 rounded-lg duration-200 group hover:shadow-xl border border-white hover:border hover:border-slate-200 flex flex-col justify-evenly items-center'>
                  <Image
                    src={'/images/contacticon3.svg'}
                    height={32}
                    width={32}
                    alt='w3era contact image'
                    className='transition-all duration-200'
                  />
                  <p className='text-[38px] lg:text-[60px] font-medium'>2,377+</p>
                  <p className='text-[19px] font-medium'>Guests</p>
                </div>
              </div>
            </div>
          </div>
          <h2 className='bg-white text-center text-[32px] px-4 lg:text-[48px] font-bold pb-12'>
            {data?.contact_page[0]?.image_title}
          </h2>
          <div className='w-full bg-[url("/images/havamahal.png")] py-8 min-h-[47vh] px-4 flex-wrap bg-center  flex justify-center items-center gap-10 lg:gap-20 '>
            <div className='flex flex-col w-[266px] gap-4 text-center h-[304px] text-white items-center justify-center'>
              <Image src={'/images/india.png'} height={85} width={85} alt='w3era contact image'></Image>
              <p className=' text-[22px] lg:text-[25px] uppercase border-b-2 border-pink font-medium'>india(HQ)</p>
              <p className="leading-[19px]">
                {basic_details?.basic_details[0].address1}
              </p>
              <p className="flex gap-3 items-center text-[18px]">
                <MdCall  className="text-pink" />
                <a href={`tel:${basic_details?.basic_details[0].phonenumber}`} className="text-blue-500">
                  {basic_details?.basic_details[0].phonenumber}
                </a>
              </p>
              <p className="flex gap-3 items-center text-[18px]">
                <IoMdMail className="text-pink" />
                <a href={`mailto:${basic_details?.basic_details[0].email}`} className="text-blue-500">
                  {basic_details?.basic_details[0].email}
                </a>
              </p>
            </div>
            <div className='min-h-[300px] bg-pink w-px hidden md:block'></div>
            <div className='flex flex-col w-[266px] h-[304px]  gap-4 text-center text-white items-center justify-center'>
              <Image src={'/images/mother.png'} height={85} width={85} alt='w3era contact image'></Image>
              <p className='text-[22px] lg:text-[25px] uppercase border-b-2 border-pink font-medium'>US OFFICE</p>
              <p className='leading-[19px]'> {basic_details?.basic_details[0].address2}</p>
              <p className="flex gap-3 items-center text-[18px]">
                <a href={`tel:${basic_details?.basic_details[0].us_number}`} className="flex gap-3 items-center">
                  <MdCall  className="text-pink" />
                  {basic_details?.basic_details[0].us_number}
                </a>
              </p>
              <p className="text-[18px] flex gap-3 items-center">
                <a href={`mailto:${basic_details?.basic_details[0].email}`} className="flex gap-3 items-center">
                  <IoMdMail className="text-pink" />
                  {basic_details?.basic_details[0].email}
                </a>
              </p>
            </div>
          </div>
          {/* <Footer /> */}
        </div>
      }
    </div>
  )
}

export default Contact

