'use client'

import Buttoon from '@/components/CommonComponent/button';
import CommonBanner from '@/components/CommonComponent/Common-Banner';
import { BASE_URL } from '@/util/api';
import {
  App,
  Button,
  Checkbox,
  ConfigProvider,
  DatePicker,
  Form,
  Input,
} from "antd";
import axios from 'axios';
import { useEffect, useState } from 'react';
import { FaArrowRightLong } from "react-icons/fa6";
import {
  FiAlertTriangle,
  FiArrowLeft,
  FiBookOpen,
  FiBriefcase,
  FiCheckCircle,
  FiPlus,
  FiTrash2,
  FiUser,
} from "react-icons/fi";

function CareerContent({ data, apidata }: any) {
  const { message } = App.useApp();
  const [apply, setApply] = useState<boolean>(false);
  const [isFresher, setIsFresher] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [form] = Form.useForm();

  // Warn on page refresh / reload while the form is active
  useEffect(() => {
    if (!apply || submitSuccess) return;

    console.warn("⚠️ Warning: Refreshing or reloading the page will reset all entered career form fields.");

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      console.warn("⚠️ Warning: Page refresh/reload detected. Career application form data will be reset.");
      e.preventDefault();
      e.returnValue = "Refreshing or reloading the page will reset your form data. Are you sure you want to continue?";
      return e.returnValue;
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [apply, submitSuccess]);

  const handleApplyClick = (jobTitle?: string) => {
    setApply(true);
    setSubmitSuccess(null);
    if (jobTitle) {
      form.setFieldsValue({ profile: jobTitle });
    }
    // Smooth scroll to form container
    if (typeof window !== "undefined") {
      setTimeout(() => {
        window.scrollTo({
          top: 450,
          behavior: 'smooth',
        });
      }, 100);
    }
  };

  const handleClose = () => {
    if (isSubmitting) return;
    setApply(false);
    setSubmitSuccess(null);
    form.resetFields();
    setIsFresher(false);
  };

  const handleSubmit = async (values: any) => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      // Format education dates while preserving all fields
      const formattedEducation = (values.education || []).map((item: any) => ({
        ...item,
        type: item?.type ? String(item.type).trim() : "",
        course: item?.course ? String(item.course).trim() : "",
        specialization: item?.specialization ? String(item.specialization).trim() : "",
        institute: item?.institute ? String(item.institute).trim() : "",
        start: item?.start
          ? (typeof item.start.format === 'function' ? item.start.format("YYYY-MM-DD") : String(item.start))
          : null,
        end: item?.end
          ? (typeof item.end.format === 'function' ? item.end.format("YYYY-MM-DD") : String(item.end))
          : null,
      }));

      // Construct the payload preserving the exact existing backend contract
      const payload: any = {
        firstName: values.firstName ? values.firstName.trim() : '',
        lastName: values.lastName ? values.lastName.trim() : '',
        email: values.email ? values.email.trim() : '',
        phone: values.phone ? values.phone.trim() : '',
        profile: values.profile ? values.profile.trim() : '',
        isFresher: isFresher || 'false',
        education: formattedEducation,
        resume: values.resume ? values.resume[0]?.name : "",
        currentCTC: values?.currentCTC ? String(values.currentCTC).trim() : undefined,
        expectedCTC: values?.expectedCTC ? String(values.expectedCTC).trim() : undefined,
        workExperience: values?.workExperience || []
      };

      // Add work experience details only if not a fresher
      if (!isFresher) {
        payload.workExperience = (values.workExperience || []).map((work: any) => ({
          name: work?.name ? String(work.name).trim() : "",
          jobTitle: work?.jobTitle ? String(work.jobTitle).trim() : "",
          start: work?.start
            ? (typeof work.start.format === 'function' ? work.start.format("YYYY") : String(work.start))
            : "",
          end: work?.end
            ? (typeof work.end.format === 'function' ? work.end.format("YYYY") : String(work.end))
            : "Present",
        }));
        payload.currentCTC = values?.currentCTC ? String(values.currentCTC).trim() : values?.currentCTC;
        payload.expectedCTC = values?.expectedCTC ? String(values.expectedCTC).trim() : values?.expectedCTC;
      }

      // Send form data using existing axios POST endpoint
      const response = await axios.post(`${BASE_URL}job-application/`, payload, {
        headers: { "Content-Type": "application/json" },
      });

      // Check response status (handles both 200 OK and 201 Created)
      if (response.status >= 200 && response.status < 300) {
        const returnedMsg = response.data?.message || "Application submitted successfully!";
        message.success(returnedMsg, 6);
        setSubmitSuccess(returnedMsg);
        form.resetFields();
        setIsFresher(false);
        if (typeof window !== "undefined") {
          window.scrollTo({
            top: 420,
            behavior: "smooth",
          });
        }
      } else {
        message.error(response.data?.message || "Failed to submit application.");
      }
    } catch (error: any) {
      const errorMsg =
        error?.response?.data?.message || "An error occurred while submitting the form. Please try again.";
      message.error(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <CommonBanner
        title={apidata?.title}
        description={apidata?.body}
        image={apidata?.image}
        image_alt={apidata?.image_alt}
        btnlink={apidata?.button_url || ''}
        btntext={apidata?.button_text}
      />

      <div className="px-4 sm:px-6 xl:px-0 xl:w-[95%] 2xl:w-[78%] py-12 mx-auto">
        {!apply && (
          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="text-pinkdarker bg-lightpink px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider inline-block mb-3">
                Join Our Team
              </span>
              <h2 className="text-homeblack text-[28px] sm:text-[34px] lg:text-[40px] font-bold tracking-tight">
                Current Job Openings in Jaipur
              </h2>
              <p className="text-homegrey text-base sm:text-lg mt-3">
                Discover career opportunities that ignite your ambition. Build the future of search marketing with us.
              </p>
            </div>

            {data?.map((elem: any, index: any) => (
              <div className="mt-8" key={index}>
                <div className="bg-lightblue rounded-xl p-5 border border-slate-100 flex items-center justify-between">
                  <h3 className="text-[20px] lg:text-[24px] font-semibold text-homeblack px-2">
                    {index + 1}. &nbsp;{elem?.title}
                  </h3>
                  <span className="text-xs sm:text-sm font-medium text-pinkdarker bg-white px-3 py-1 rounded-full border border-pinkdarker/20 shadow-2xs">
                    {elem?.card?.length || 0} Open Roles
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
                  {elem?.card?.map((card: any, cardIndex: any) => (
                    <div
                      className="rounded-2xl p-6 flex flex-col justify-between gap-4 bg-white border-2 border-lightblue hover:border-pinkdarker/30 hover:shadow-xl transition-all duration-300"
                      key={cardIndex}
                    >
                      <div>
                        <p className="text-[20px] lg:text-[22px] text-homeblack font-semibold">
                          {card?.title}
                        </p>
                        <p className="text-[15px] lg:text-[16px] text-homegrey leading-relaxed mt-2">
                          {card?.description}
                        </p>
                      </div>
                      <div className="pt-2" onClick={() => handleApplyClick(card?.title)}>
                        <Buttoon type="primary" content="Apply Now" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {apply && (
          <div className="w-full max-w-4xl mx-auto rounded-3xl bg-lightblue/60 p-3 sm:p-6 lg:p-8 transition-all duration-300">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-5 sm:p-8 lg:p-10 relative overflow-hidden">
              {submitSuccess ? (
                /* Success Message View */
                <div className="py-8 px-2 sm:px-4 text-center max-w-xl mx-auto">
                  <div className="w-20 h-20 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-5 border-2 border-green-200 shadow-sm">
                    <FiCheckCircle className="text-4xl" />
                  </div>
                  <span className="text-pinkdarker bg-lightpink px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider inline-block mb-3">
                    Application Received
                  </span>
                  <h2 className="text-homeblack text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                    Application Submitted Successfully!
                  </h2>
                  <div className="p-4 rounded-xl bg-lightblue border border-slate-200/80 mb-5 text-left sm:text-center">
                    <p className="text-homeblack font-semibold text-sm sm:text-base m-0">
                      {submitSuccess}
                    </p>
                  </div>
                  <p className="text-homegrey text-sm sm:text-base leading-relaxed mb-8">
                    Thank you for applying to W3era. Our recruitment team has received your application and will review your profile. If your skills match our requirements, we will reach out to you via email or phone.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitSuccess(null);
                        setApply(false);
                      }}
                      className="w-full sm:w-auto px-6 h-12 rounded-xl bg-pinkdarker hover:bg-[#c00e37] text-white font-semibold text-sm sm:text-base shadow-md transition-all cursor-pointer"
                    >
                      Back to Job Openings
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitSuccess(null);
                        form.resetFields();
                      }}
                      className="w-full sm:w-auto px-6 h-12 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-homeblack font-semibold text-sm sm:text-base transition-colors cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                  </div>
                </div>
              ) : (
                /* Application Form */
                <>
                  {/* Top Navigation & Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
                    <div>
                      <span className="text-pinkdarker bg-lightpink px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider inline-block mb-2">
                        Application Form
                      </span>
                      <h2 className="text-homeblack text-[26px] sm:text-[32px] font-bold tracking-tight">
                        Apply for Job
                      </h2>
                      <p className="text-homegrey text-sm sm:text-base mt-1">
                        Take the next step in your career. Fill out your details below.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleClose}
                      disabled={isSubmitting}
                      className="self-start sm:self-center inline-flex items-center gap-2 text-sm font-semibold text-homegrey hover:text-pinkdarker bg-slate-50 hover:bg-lightpink/50 border border-slate-200 rounded-xl px-4 py-2.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                      aria-label="Back to Job Openings"
                    >
                      <FiArrowLeft className="text-base" />
                      <span>Back to Openings</span>
                    </button>
                  </div>



                  <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmit}
                    validateTrigger={["onBlur", "onChange"]}
                    scrollToFirstError={{ behavior: "smooth", block: "center" }}
                    initialValues={{ education: [{}], workExperience: [{}] }}
                    requiredMark="optional"
                  >
                    {/* Section 1: Personal Details */}
                    <div className="mb-8">
                      <div className="flex items-center gap-2.5 mb-4 pb-2 border-b border-slate-100">
                        <div className="w-8 h-8 rounded-lg bg-lightpink text-pinkdarker flex items-center justify-center font-bold">
                          <FiUser className="text-base" />
                        </div>
                        <div>
                          <h3 className="text-[17px] font-semibold text-homeblack m-0 p-0">
                            Personal Information
                          </h3>
                          <p className="text-xs text-homegrey m-0 p-0">
                            Please provide your name, email, and contact number.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Form.Item
                          name="firstName"
                          label={<span className="font-medium text-homeblack text-[14px]">First Name</span>}
                          rules={[
                            { required: true, whitespace: true, message: "Please enter your first name!" },
                            {
                              pattern: /^[A-Za-z\s.'-]+$/,
                              message: "First name can only contain letters and standard characters!",
                            },
                            { min: 2, message: "First name must be at least 2 characters!" },
                            { max: 50, message: "First name cannot exceed 50 characters!" },
                          ]}
                        >
                          <Input
                            placeholder="E.g., John"
                            className="rounded-lg border-gray-300 py-2.5 px-3.5 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker focus:ring-1 focus:ring-pinkdarker transition-all"
                          />
                        </Form.Item>

                        <Form.Item
                          name="lastName"
                          label={<span className="font-medium text-homeblack text-[14px]">Last Name</span>}
                          rules={[
                            { required: true, whitespace: true, message: "Please enter your last name!" },
                            {
                              pattern: /^[A-Za-z\s.'-]+$/,
                              message: "Last name can only contain letters and standard characters!",
                            },
                            { max: 50, message: "Last name cannot exceed 50 characters!" },
                          ]}
                        >
                          <Input
                            placeholder="E.g., Doe"
                            className="rounded-lg border-gray-300 py-2.5 px-3.5 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker focus:ring-1 focus:ring-pinkdarker transition-all"
                          />
                        </Form.Item>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Form.Item
                          name="email"
                          label={<span className="font-medium text-homeblack text-[14px]">Email Address</span>}
                          rules={[
                            { required: true, whitespace: true, message: "Please enter your email address!" },
                            {
                              pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                              message: "Please enter a valid email address (e.g., john@example.com)!",
                            },
                          ]}
                        >
                          <Input
                            type="email"
                            placeholder="E.g., john.doe@example.com"
                            className="rounded-lg border-gray-300 py-2.5 px-3.5 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker focus:ring-1 focus:ring-pinkdarker transition-all"
                          />
                        </Form.Item>

                        <Form.Item
                          name="phone"
                          label={<span className="font-medium text-homeblack text-[14px]">Phone Number</span>}
                          rules={[
                            { required: true, whitespace: true, message: "Please enter your phone number!" },
                            {
                              pattern: /^[0-9]{10}$/,
                              message: "Phone number must be exactly 10 digits!",
                            },
                          ]}
                        >
                          <Input
                            placeholder="E.g., 9876543210"
                            maxLength={10}
                            className="rounded-lg border-gray-300 py-2.5 px-3.5 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker focus:ring-1 focus:ring-pinkdarker transition-all"
                          />
                        </Form.Item>
                      </div>
                    </div>

                    {/* Section 2: Position & Fresher Status */}
                    <div className="mb-8">
                      <div className="flex items-center gap-2.5 mb-4 pb-2 border-b border-slate-100">
                        <div className="w-8 h-8 rounded-lg bg-lightpink text-pinkdarker flex items-center justify-center font-bold">
                          <FiBriefcase className="text-base" />
                        </div>
                        <div>
                          <h3 className="text-[17px] font-semibold text-homeblack m-0 p-0">
                            Role & Career Status
                          </h3>
                          <p className="text-xs text-homegrey m-0 p-0">
                            Specify the desired position and whether you are a fresher.
                          </p>
                        </div>
                      </div>

                      <Form.Item
                        name="profile"
                        label={
                          <span className="font-medium text-homeblack text-[14px]">
                            Profile You Want to Apply For
                          </span>
                        }
                        rules={[{ required: true, whitespace: true, message: "Please specify the job profile!" }]}
                      >
                        <Input
                          placeholder="E.g., SEO Specialist / Content Writer / Full Stack Developer"
                          className="rounded-lg border-gray-300 py-2.5 px-3.5 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker focus:ring-1 focus:ring-pinkdarker transition-all"
                        />
                      </Form.Item>

                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 mb-2 hover:bg-slate-100/60 transition-colors">
                        <Form.Item name="isFresher" valuePropName="checked" className="m-0">
                          <Checkbox
                            checked={isFresher}
                            onChange={(e) => setIsFresher(e.target.checked)}
                            className="text-homeblack text-[15px]"
                          >
                            <span className="font-semibold text-homeblack">I am a fresher</span>
                            <span className="block text-xs text-homegrey mt-0.5">
                              Check this option if you are a fresh graduate or have no prior full-time corporate work experience.
                            </span>
                          </Checkbox>
                        </Form.Item>
                      </div>
                    </div>

                    {/* Section 3: Professional Experience (when !isFresher) */}
                    {!isFresher && (
                      <div className="mb-8">
                        <div className="flex items-center gap-2.5 mb-4 pb-2 border-b border-slate-100">
                          <div className="w-8 h-8 rounded-lg bg-lightpink text-pinkdarker flex items-center justify-center font-bold">
                            <FiBriefcase className="text-base" />
                          </div>
                          <div>
                            <h3 className="text-[17px] font-semibold text-homeblack m-0 p-0">
                              Work Experience
                            </h3>
                            <p className="text-xs text-homegrey m-0 p-0">
                              List your employment history (starting with your most recent company).
                            </p>
                          </div>
                        </div>

                        <Form.List name="workExperience">
                          {(fields, { add, remove }) => (
                            <div className="space-y-4">
                              {fields.map(({ key, name, ...restField }, idx) => (
                                <div
                                key={key}
                                className="bg-slate-50/80 rounded-xl p-4 sm:p-5 border border-slate-200 relative group transition-all hover:border-slate-300"
                              >
                                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/60">
                                  <span className="text-xs font-bold uppercase tracking-wider text-pinkdarker bg-white px-2.5 py-1 rounded-md border border-pinkdarker/20">
                                    Experience #{idx + 1}
                                  </span>
                                  {fields.length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() => remove(name)}
                                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-700 hover:bg-red-50 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                                      aria-label={`Remove experience entry ${idx + 1}`}
                                    >
                                      <FiTrash2 className="text-sm" />
                                      <span>Remove</span>
                                    </button>
                                  )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <Form.Item
                                    {...restField}
                                    label={<span className="font-medium text-homeblack text-[13px]">Company Name</span>}
                                    name={[name, "name"]}
                                    rules={[{ required: true, whitespace: true, message: "Company name is required!" }]}
                                  >
                                    <Input
                                      placeholder="E.g., Google / Acme Corp"
                                      className="rounded-lg border-gray-300 py-2 px-3 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker"
                                    />
                                  </Form.Item>

                                  <Form.Item
                                    {...restField}
                                    label={<span className="font-medium text-homeblack text-[13px]">Job Title</span>}
                                    name={[name, "jobTitle"]}
                                    rules={[{ required: true, whitespace: true, message: "Job title is required!" }]}
                                  >
                                    <Input
                                      placeholder="E.g., Senior SEO Analyst"
                                      className="rounded-lg border-gray-300 py-2 px-3 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker"
                                    />
                                  </Form.Item>

                                  <Form.Item
                                    {...restField}
                                    label={<span className="font-medium text-homeblack text-[13px]">Start Date</span>}
                                    name={[name, "start"]}
                                    rules={[{ required: true, message: "Start date is required!" }]}
                                  >
                                    <DatePicker
                                      placeholder="Select start date"
                                      className="w-full rounded-lg border-gray-300 py-2 px-3 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker"
                                    />
                                  </Form.Item>

                                  <Form.Item
                                    {...restField}
                                    label={
                                      <span className="font-medium text-homeblack text-[13px]">
                                        End Date <span className="text-xs text-homegrey font-normal">(Leave blank if currently working)</span>
                                      </span>
                                    }
                                    name={[name, "end"]}
                                  >
                                    <DatePicker
                                      placeholder="Select end date or present"
                                      className="w-full rounded-lg border-gray-300 py-2 px-3 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker"
                                    />
                                  </Form.Item>
                                </div>
                              </div>
                            ))}

                            <Button
                              type="dashed"
                              onClick={() => add()}
                              icon={<FiPlus className="text-base" />}
                              className="w-full h-11 border-dashed border-2 border-pinkdarker/30 hover:border-pinkdarker text-pinkdarker hover:bg-lightpink/30 font-semibold rounded-xl flex items-center justify-center gap-2 transition-all"
                            >
                              Add Another Work Experience
                            </Button>
                          </div>
                        )}
                      </Form.List>

                      {/* CTC Compensation Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-5 border-t border-slate-200">
                        <Form.Item
                          name="currentCTC"
                          label={<span className="font-medium text-homeblack text-[14px]">Current CTC (Annual)</span>}
                        >
                          <Input
                            placeholder="E.g., 5,00,000 INR"
                            className="rounded-lg border-gray-300 py-2.5 px-3.5 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker focus:ring-1 focus:ring-pinkdarker transition-all"
                          />
                        </Form.Item>

                        <Form.Item
                          name="expectedCTC"
                          label={<span className="font-medium text-homeblack text-[14px]">Expected CTC (Annual)</span>}
                        >
                          <Input
                            placeholder="E.g., 7,50,000 INR"
                            className="rounded-lg border-gray-300 py-2.5 px-3.5 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker focus:ring-1 focus:ring-pinkdarker transition-all"
                          />
                        </Form.Item>
                      </div>
                    </div>
                  )}

                  {/* Section 4: Educational Details */}
                  <div className="mb-8">
                    <div className="flex items-center gap-2.5 mb-4 pb-2 border-b border-slate-100">
                      <div className="w-8 h-8 rounded-lg bg-lightpink text-pinkdarker flex items-center justify-center font-bold">
                        <FiBookOpen className="text-base" />
                      </div>
                      <div>
                        <h3 className="text-[17px] font-semibold text-homeblack m-0 p-0">
                          Educational Qualifications
                        </h3>
                        <p className="text-xs text-homegrey m-0 p-0">
                          Add your degrees, diplomas, or academic achievements.
                        </p>
                      </div>
                    </div>

                    <Form.List name="education">
                      {(fields, { add, remove }) => (
                        <div className="space-y-4">
                          {fields.map(({ key, name, ...restField }, idx) => (
                            <div
                              key={key}
                              className="bg-slate-50/80 rounded-xl p-4 sm:p-5 border border-slate-200 relative group transition-all hover:border-slate-300"
                            >
                              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/60">
                                <span className="text-xs font-bold uppercase tracking-wider text-pinkdarker bg-white px-2.5 py-1 rounded-md border border-pinkdarker/20">
                                  Education #{idx + 1}
                                </span>
                                {fields.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => remove(name)}
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-700 hover:bg-red-50 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                                    aria-label={`Remove education entry ${idx + 1}`}
                                  >
                                    <FiTrash2 className="text-sm" />
                                    <span>Remove</span>
                                  </button>
                                )}
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                <Form.Item
                                  {...restField}
                                  label={<span className="font-medium text-homeblack text-[13px]">Education Level</span>}
                                  name={[name, "type"]}
                                  rules={[{ required: true, whitespace: true, message: "Education level is required!" }]}
                                >
                                  <Input
                                    placeholder="E.g., Bachelor's, Master's"
                                    className="rounded-lg border-gray-300 py-2 px-3 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker"
                                  />
                                </Form.Item>

                                <Form.Item
                                  {...restField}
                                  label={<span className="font-medium text-homeblack text-[13px]">Course / Degree</span>}
                                  name={[name, "course"]}
                                  rules={[{ required: true, whitespace: true, message: "Course name is required!" }]}
                                >
                                  <Input
                                    placeholder="E.g., B.Tech, MBA, BCA"
                                    className="rounded-lg border-gray-300 py-2 px-3 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker"
                                  />
                                </Form.Item>

                                <Form.Item
                                  {...restField}
                                  label={<span className="font-medium text-homeblack text-[13px]">Specialization</span>}
                                  name={[name, "specialization"]}
                                >
                                  <Input
                                    placeholder="E.g., Computer Science"
                                    className="rounded-lg border-gray-300 py-2 px-3 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker"
                                  />
                                </Form.Item>

                                <Form.Item
                                  {...restField}
                                  label={<span className="font-medium text-homeblack text-[13px]">Institute / University</span>}
                                  name={[name, "institute"]}
                                  rules={[{ required: true, whitespace: true, message: "Institute name is required!" }]}
                                >
                                  <Input
                                    placeholder="E.g., University of Rajasthan"
                                    className="rounded-lg border-gray-300 py-2 px-3 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker"
                                  />
                                </Form.Item>

                                <Form.Item
                                  {...restField}
                                  label={<span className="font-medium text-homeblack text-[13px]">Start Date</span>}
                                  name={[name, "start"]}
                                >
                                  <DatePicker
                                    placeholder="Start date"
                                    className="w-full rounded-lg border-gray-300 py-2 px-3 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker"
                                  />
                                </Form.Item>

                                <Form.Item
                                  {...restField}
                                  label={<span className="font-medium text-homeblack text-[13px]">End Date</span>}
                                  name={[name, "end"]}
                                >
                                  <DatePicker
                                    placeholder="End date / Expected"
                                    className="w-full rounded-lg border-gray-300 py-2 px-3 shadow-2xs hover:border-pinkdarker focus:border-pinkdarker"
                                  />
                                </Form.Item>
                              </div>
                            </div>
                          ))}

                          <Button
                            type="dashed"
                            onClick={() => add()}
                            icon={<FiPlus className="text-base" />}
                            className="w-full h-11 border-dashed border-2 border-pinkdarker/30 hover:border-pinkdarker text-pinkdarker hover:bg-lightpink/30 font-semibold rounded-xl flex items-center justify-center gap-2 transition-all"
                          >
                            Add Another Education Detail
                          </Button>
                        </div>
                      )}
                    </Form.List>
                  </div>

                  {/* Form Submission Actions */}
                  <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-end gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={handleClose}
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-6 h-12 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-homeblack font-semibold text-sm sm:text-base transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Cancel
                    </button>

                    <Button
                      type="primary"
                      htmlType="submit"
                      loading={isSubmitting}
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-8 h-12 rounded-xl bg-pinkdarker hover:bg-[#c00e37] text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 border-none cursor-pointer"
                    >
                      <span>{isSubmitting ? "Submitting Application..." : "Submit Application"}</span>
                      {!isSubmitting && <FaArrowRightLong className="text-base transition-transform group-hover:translate-x-1" />}
                    </Button>
                  </div>
                </Form>
              </>
            )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Page({ data, apidata }: any) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#DA103F",
          borderRadius: 8,
          colorError: "#EF1649",
          fontFamily: "inherit",
        },
      }}
    >
      <App>
        <CareerContent data={data} apidata={apidata} />
      </App>
    </ConfigProvider>
  );
}
