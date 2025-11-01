"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "@/app/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const initialState = {
  message: "",
  errors: null,
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full rounded-full" size="lg" disabled={pending}>
      {pending ? "Sending..." : "Send Message"}
    </Button>
  );
}

export function ContactSection() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      toast({
        title: "Success!",
        description: state.message,
      });
      formRef.current?.reset();
    } else if (state.message && state.errors) {
       toast({
        title: "Oops!",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-br from-[#4A148C] to-[#8E24AA] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Card className="bg-background/10 backdrop-blur-lg border-white/20 text-white">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl md:text-4xl font-bold font-headline">Get in Touch</CardTitle>
              <CardDescription className="text-lg text-violet-200 mt-2">
                Have a project in mind or just want to say hello? We'd love to hear from you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form ref={formRef} action={formAction} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-violet-200">Name</Label>
                  <Input id="name" name="name" placeholder="Your Name" required className="bg-white/10 border-white/20 placeholder:text-violet-300 text-white focus:bg-white/20" />
                  {state.errors?.name && <p className="text-sm text-yellow-300">{state.errors.name[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-violet-200">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="your.email@example.com" required className="bg-white/10 border-white/20 placeholder:text-violet-300 text-white focus:bg-white/20" />
                  {state.errors?.email && <p className="text-sm text-yellow-300">{state.errors.email[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-violet-200">Message</Label>
                  <Textarea id="message" name="message" placeholder="Tell us about your project..." rows={5} required className="bg-white/10 border-white/20 placeholder:text-violet-300 text-white focus:bg-white/20" />
                  {state.errors?.message && <p className="text-sm text-yellow-300">{state.errors.message[0]}</p>}
                </div>
                <div>
                  <SubmitButton />
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}