"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { sendInquiry } from "@/lib/inquiry";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  service: z.string().min(1, "Please select a service."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    await sendInquiry("New Contact Inquiry — DU Graphics & Printers", [
      { label: "Full Name", value: values.fullName },
      { label: "Phone", value: values.phone },
      { label: "Email", value: values.email },
      { label: "Interested In", value: values.service },
      { label: "Message", value: values.message },
    ]);
    setIsSubmitting(false);
    setIsSubmitted(true);
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Full Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="John Doe" 
                            className="bg-white/5 border-white/10 rounded-xl py-6 focus:border-neon-lime transition-all" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage className="text-red-400 text-xs" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Phone Number</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="+92 XXX XXXXXXX" 
                            className="bg-white/5 border-white/10 rounded-xl py-6 focus:border-neon-lime transition-all" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage className="text-red-400 text-xs" />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Email Address</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="john@example.com" 
                            className="bg-white/5 border-white/10 rounded-xl py-6 focus:border-neon-lime transition-all" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage className="text-red-400 text-xs" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Interested In</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white/5 border-white/10 rounded-xl py-6 focus:border-neon-lime transition-all">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-deep-charcoal border-white/10">
                            <SelectItem value="graphic-design">Graphic Designing</SelectItem>
                            <SelectItem value="printing">Printing Services</SelectItem>
                            <SelectItem value="notebooks">Notebook Manufacturing</SelectItem>
                            <SelectItem value="web-dev">Web Development</SelectItem>
                            <SelectItem value="stationery">Stationery Items</SelectItem>
                            <SelectItem value="marketing">Marketing Materials</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-red-400 text-xs" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Your Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your project..." 
                          className="bg-white/5 border-white/10 rounded-xl min-h-[150px] focus:border-neon-lime transition-all" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-neon-lime text-black hover:bg-electric-cyan hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all duration-500 font-bold py-8 text-xl rounded-2xl shadow-xl shadow-neon-lime/20 group"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  {isSubmitting ? <Loader2 className="ml-2 animate-spin" /> : <Send className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                </Button>
              </form>
            </Form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center py-20"
          >
            <div className="w-24 h-24 bg-neon-lime/20 rounded-full flex items-center justify-center text-neon-lime mb-8">
              <CheckCircle2 size={48} className="animate-bounce" />
            </div>
            <h3 className="text-3xl font-headline font-bold text-white mb-4">Message Sent Successfully!</h3>
            <p className="text-white/60 max-sm mx-auto mb-10">
              Your inquiry has been sent to our WhatsApp and email. Just press send in the WhatsApp chat that opened, and our team will reply shortly.
            </p>
            <Button 
              variant="outline" 
              onClick={() => setIsSubmitted(false)}
              className="border-white/10 text-white hover:bg-white/5 rounded-full px-10"
            >
              Send Another Message
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
