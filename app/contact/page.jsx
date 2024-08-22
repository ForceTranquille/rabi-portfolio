"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import emailjs from 'emailjs-com';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const info = [
  {
    icon: <FaPhoneAlt />,
    title: "Phone",
    description: "(+1) 514 242 9751",
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    description: "rabi.marhoum@outlook.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Address",
    description: "Montréal, Québec, Canada",
  },
];

import { motion } from "framer-motion";

const sendEmail = (data) => {
  emailjs.send('service_1syp4bs', 'template_2lt1hvc', data, 'e8NBBNVhvWRAJ6J66')
    .then((result) => {
        console.log('SUCCESS!', result.status, result.text);
        toast.success('Message sent successfully!');
    }, (error) => {
        console.log('FAILED...', error.text);
        toast.error('Failed to send message.');
    });
};

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();

  const handleSelectChange = (value) => {
    setValue("service", value, { shouldValidate: true });
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="py-6"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-[30px]">
          {/* form */}
          <div className="xl:w-[54%] order-2 xl:order-none">
            <form className="flex flex-col gap-6 p-10 bg-[#27272c] rounded-xl" onSubmit={handleSubmit(sendEmail)}>
              <h3 className="text-4xl text-accent">Let's work together</h3>
              <p className="text-white/60">
              We are excited to collaborate with you! Whether you have a project in mind or need our services, 
              we’re here to help. Please fill out the form below with your contact details and a brief message about your needs. We’ll get back to you as soon as possible.
              </p>
              {/* input */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input type="text" name="firstname" placeholder="Firstname" {...register("firstname", { required: "Firstname is required" })} />
                {errors.firstname && <span className="text-red-500">{errors.firstname.message}</span>}
                <Input type="text" name="lastname" placeholder="Lastname" {...register("lastname", { required: "Lastname is required" })} />
                {errors.lastname && <span className="text-red-500">{errors.lastname.message}</span>}
                <Input type="email" name="email" placeholder="Email address" {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" } })} />
                {errors.email && <span className="text-red-500">{errors.email.message}</span>}
                <Input type="tel" name="phone" placeholder="Phone number" {...register("phone", { required: "Phone number is required", pattern: { value: /^[0-9]+$/, message: "Invalid phone number" } })} />
                {errors.phone && <span className="text-red-500">{errors.phone.message}</span>}
              </div>
              {/* select */}
              <Select name="service" onValueChange={handleSelectChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Select a service</SelectLabel>
                    <SelectItem value="web">Web Development</SelectItem>
                    <SelectItem value="desktop">Desktop Development</SelectItem>
                    <SelectItem value="cloud">Cloud Development</SelectItem>
                    <SelectItem value="mobile">Mobile Development</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {errors.service && <span className="text-red-500">{errors.service.message}</span>}
              {/* textarea */}
              <Textarea
                name="message"
                className="h-[200px]"
                placeholder="Type your message here."
                {...register("message", { required: "Message is required" })}
              />
              {errors.message && <span className="text-red-500">{errors.message.message}</span>}
              {/* btn */}
              <Button size="md" className="max-w-40" type="submit">
                Send message
              </Button>
              <ToastContainer />
            </form>
          </div>
          {/* info */}
          <div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
            <ul className="flex flex-col gap-10">
              {info.map((item, index) => {
                return (
                  <li key={index} className="flex items-center gap-6">
                    <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#27272c] text-accent rounded-md flex items-center justify-center">
                      <div className="text-[28px]">{item.icon}</div>
                    </div>
                    <div className="flex-1">
                      <p className="text-white/60">{item.title}</p>
                      <h3 className="text-xl">{item.description}</h3>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
