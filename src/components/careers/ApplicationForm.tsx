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
import { sendInquiry } from "@/lib/inquiry";
import FileUpload from "@/components/FileUpload";

const appSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  position: z.string().min(1, "Please select a position"),
  experience: z.string().min(1, "Experience is required"),
  portfolio: z.string().url("Please enter a valid URL").or(z.literal("")),
  message: z.string().min(20, "Please provide a short cover message"),
});

export default function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const form = useForm<z.infer<typeof appSchema>>({
    resolver: zodResolver(appSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      position: "",
      experience: "",
      portfolio: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof appSchema>) {
    setIsSubmitting(true);
    await sendInquiry("New Job Application — DU Graphics & Printers", [
      { label: "Full Name", value: values.fullName },
      { label: "Email", value: values.email },
      { label: "Phone", value: values.phone },
      { label: "Position", value: values.position },
      { label: "Experience", value: values.experience },
      { label: "Portfolio", value: values.portfolio },
      { label: "Cover Message", value: values.message },
      {
        label: "Resume",
        value: files.length
          ? `${files[0].name} (attached to the email copy)`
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
          key="app-form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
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
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Email Address *</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" className="bg-white/5 border-white/10 rounded-xl focus:border-neon-lime py-6" {...field} />
                      </FormControl>
                      <FormMessage className="text-xs text-red-400" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                <FormField
                  control={form.control}
                  name="position"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Position *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white/5 border-white/10 rounded-xl py-6 focus:border-neon-lime">
                            <SelectValue placeholder="Choose role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-deep-charcoal border-white/10 text-white">
                          <SelectItem value="graphic-designer">Graphic Designer</SelectItem>
                          <SelectItem value="printing-operator">Printing Operator</SelectItem>
                          <SelectItem value="social-media">Social Media Manager</SelectItem>
                          <SelectItem value="sales-executive">Sales Executive</SelectItem>
                          <SelectItem value="marketing-specialist">Marketing Specialist</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-xs text-red-400" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="experience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Years of Experience *</FormLabel>
                      <Input placeholder="e.g. 3 Years" className="bg-white/5 border-white/10 rounded-xl focus:border-neon-lime py-6" {...field} />
                      <FormMessage className="text-xs text-red-400" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="portfolio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Portfolio / Website Link</FormLabel>
                      <FormControl>
                        <Input placeholder="https://yourwork.com" className="bg-white/5 border-white/10 rounded-xl focus:border-neon-lime py-6" {...field} />
                      </FormControl>
                      <FormMessage className="text-xs text-red-400" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-2">
                <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Upload Resume (PDF) *</FormLabel>
                <FileUpload
                  files={files}
                  onChange={setFiles}
                  accept=".pdf"
                  multiple={false}
                  maxSizeMB={5}
                  dropText="Drop your resume"
                  hint="PDF Only (Max 5MB)"
                />
              </div>

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Cover Message *</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Tell us why you're a great fit..." 
                        className="bg-white/5 border-white/10 rounded-xl min-h-[120px] focus:border-neon-lime" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-red-400" />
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
                    Submit Application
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
            <CheckCircle2 size={48} />
          </div>
          <h3 className="text-3xl font-headline font-bold text-white mb-4">Application Sent!</h3>
          <p className="text-white/50 max-w-sm mx-auto mb-10 text-lg">
            Thanks for reaching out. Our HR team will review your application and get back to you if there's a match.
          </p>
          <Button 
            variant="outline" 
            onClick={() => setIsSuccess(false)}
            className="border-white/10 text-white hover:bg-white/5 rounded-full px-10"
          >
            Apply for another role
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
