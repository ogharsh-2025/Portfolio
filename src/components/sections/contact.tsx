"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto ">
      <SectionHeader
        id="contact"
        className="static pt-20 mb-12"
        title={<>LET&apos;S CONNECT</>}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 z-[9999] mx-4">
        <Card className="min-w-0 bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl mb-16">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-4xl">Contact Me</CardTitle>
            <CardDescription>
              Email me at{" "}
              <a
                target="_blank"
                href={`mailto:${config.email}`}
                className="break-all text-foreground underline cursor-can-hover rounded-lg"
              >
                {config.email}
              </a>{" "}
              or write a message below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
