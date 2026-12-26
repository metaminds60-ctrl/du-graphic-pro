"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Upload, Loader2 } from "lucide-react";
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
import { Checkbox } from "@/components/ui/checkbox";
import { sendInquiry } from "@/lib/inquiry";
import FileUpload from "@/components/FileUpload";

const quoteSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  companyName: z.string().optional(),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  service: z.string().min(1, "Please select a service"),
  description: z.string().min(20, "Please provide more project details"),
  quantity: z.string().optional(),
  budget: z.string().min(1, "Please select a budget range"),
  timeline: z.string().min(1, "Please select a timeline"),
  agreement: z.boolean().refine(val => val === true, "Agreement is required"),
});

export default function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const form = useForm<z.infer<typeof quoteSchema>>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      service: "",
      description: "",
      quantity: "",
      budget: "",
      timeline: "",
      agreement: false,
    },
  });

  async function onSubmit(values: z.infer<typeof quoteSchema>) {
    setIsSubmitting(true);
    await sendInquiry("New Quote Request — DU Graphics & Printers", [
      { label: "Full Name", value: values.fullName },
      { label: "Company", value: values.companyName },
      { label: "Email", value: values.email },
      { label: "Phone", value: values.phone },
      { label: "Service", value: values.service },
      { label: "Project Description", value: values.description },
      { label: "Quantity", value: values.quantity },
      { label: "Budget", value: values.budget },
      { label: "Timeline", value: values.timeline },
      {
        label: "Reference Files",
        value: files.length
          ? `${files.map((f) => f.name).join(", ")} (attached to the email copy)`
          : undefined,
      },
    ], files);
    setIsSubmitting(false);
    setIsSuccess(true);
  }

  return (
    <AnimatePresence mode="wait">
      {!isSuccess ? (
        <motion.div
          key="quote-form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Full Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" className="bg-white/5 border-white/10 rounded-xl focus:border-neon-lime py-6" {...field} />
                      </FormControl>
                      <FormMessage className="text-xs text-red-400" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Company Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Optional" className="bg-white/5 border-white/10 rounded-xl focus:border-neon-lime py-6" {...field} />
                      </FormControl>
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
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Email Address *</FormLabel>
                      <FormControl>
                        <Input placeholder="john@company.com" className="bg-white/5 border-white/10 rounded-xl focus:border-neon-lime py-6" {...field} />
                      </FormControl>
                      <FormMessage className="text-xs text-red-400" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Phone Number *</FormLabel>
                      <FormControl>
                        <Input placeholder="+92 XXX XXXXXXX" className="bg-white/5 border-white/10 rounded-xl focus:border-neon-lime py-6" {...field} />
                      </FormControl>
                      <FormMessage className="text-xs text-red-400" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Service Required *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white/5 border-white/10 rounded-xl py-6 focus:border-neon-lime">
                            <SelectValue placeholder="Choose a service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-deep-charcoal border-white/10 text-white">
                          <SelectItem value="graphic-design">Graphic Designing</SelectItem>
                          <SelectItem value="printing">Printing Services</SelectItem>
                          <SelectItem value="notebooks">Notebook Manufacturing</SelectItem>
                          <SelectItem value="web-dev">Web Development</SelectItem>
                          <SelectItem value="stationery">Stationery Items</SelectItem>
                          <SelectItem value="marketing">Marketing Materials</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-xs text-red-400" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Estimated Quantity</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. 500 units" className="bg-white/5 border-white/10 rounded-xl focus:border-neon-lime py-6" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Project Description *</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Tell us more about the specifications, size, colors, and materials..." 
                        className="bg-white/5 border-white/10 rounded-xl min-h-[120px] focus:border-neon-lime" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-red-400" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Budget Range (PKR) *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white/5 border-white/10 rounded-xl py-6 focus:border-neon-lime">
                            <SelectValue placeholder="Select budget" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-deep-charcoal border-white/10 text-white">
                          <SelectItem value="under-50k">Under 50,000</SelectItem>
                          <SelectItem value="50k-100k">50,000 – 100,000</SelectItem>
                          <SelectItem value="100k-300k">100,000 – 300,000</SelectItem>
                          <SelectItem value="300k-plus">300,000+</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-xs text-red-400" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="timeline"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Project Timeline *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white/5 border-white/10 rounded-xl py-6 focus:border-neon-lime">
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-deep-charcoal border-white/10 text-white">
                          <SelectItem value="urgent">Urgent (1 week)</SelectItem>
                          <SelectItem value="standard">2 – 4 Weeks</SelectItem>
                          <SelectItem value="long">1 – 2 Months</SelectItem>
                          <SelectItem value="flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-xs text-red-400" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-2">
                <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Upload Reference Files</FormLabel>
                <FileUpload
                  files={files}
                  onChange={setFiles}
                  accept=".pdf,.jpg,.jpeg,.png,.ai,.psd"
                  multiple
                  maxSizeMB={20}
                  dropText="Drag and drop files"
                  hint="PDF, JPG, PNG, AI, PSD (Max 20MB each)"
                />
              </div>

              <FormField
                control={form.control}
                name="agreement"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-4 bg-white/5 rounded-xl border border-white/5">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="border-white/20 data-[state=checked]:bg-neon-lime data-[state=checked]:text-black"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-xs text-white/50 cursor-pointer">
                        I agree to the terms and understand that DU Graphics will contact me to finalize the specifications.
                      </FormLabel>
                      <FormMessage className="text-[10px] text-red-400" />
                    </div>
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-neon-lime text-black hover:bg-electric-cyan hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all duration-500 font-bold py-8 text-xl rounded-2xl shadow-2xl shadow-neon-lime/20 group relative overflow-hidden transition-all duration-500"
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    Submit Quote Request
                    <Send className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </Form>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center text-center py-20"
        >
          <div className="w-24 h-24 bg-neon-lime/10 rounded-full flex items-center justify-center text-neon-lime mb-8 border border-neon-lime/20">
            <CheckCircle2 size={48} className="animate-pulse" />
          </div>
          <h3 className="text-3xl font-headline font-bold text-white mb-4">Inquiry Received!</h3>
          <p className="text-white/50 max-w-sm mx-auto mb-10 text-lg">
            Our estimation team has been notified. We will review your project requirements and get back to you within 1 business day.
          </p>
          <Button 
            variant="outline" 
            onClick={() => setIsSuccess(false)}
            className="border-white/10 text-white hover:bg-white/5 rounded-full px-10"
          >
            Submit Another Request
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
