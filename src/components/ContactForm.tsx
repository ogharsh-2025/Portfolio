"use client";
import { ChevronRight, Loader2 } from "lucide-react";
import React from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/ace-input";
import { Textarea } from "./ui/ace-textarea";
import { cn } from "@/lib/utils";
import { useToast } from "./ui/use-toast";
import { Button } from "./ui/button";
import { config } from "@/data/config";
import { z } from "zod";

const formSchema = z.object({
  fullName: z
    .string()
    .trim()
    .max(100)
    .min(2, "Full name must be at least 2 characters"),
  email: z.string().trim().max(254).email("Please enter a valid email address"),
  message: z
    .string()
    .trim()
    .max(4000)
    .min(10, "Message must be at least 10 characters"),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof formSchema>, string>>;

type Delivery =
  | { delivery: "web3forms"; accessKey: string }
  | { delivery: "server" }
  | { delivery: "unavailable" };

const ContactForm = () => {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [errors, setErrors] = React.useState<FieldErrors>({});

  const { toast } = useToast();
  const [sendFailed, setSendFailed] = React.useState(false);

  const [settings, setSettings] = React.useState<Delivery | null>(null);
  const direct = settings && settings.delivery !== "unavailable";
  React.useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/send", { signal: ctrl.signal, cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setSettings(data ?? { delivery: "unavailable" }))
      .catch(() => {
        if (!ctrl.signal.aborted) setSettings({ delivery: "unavailable" });
      });
    return () => ctrl.abort();
  }, []);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!direct || loading) return;
    const botcheck = new FormData(e.currentTarget).has("botcheck");
    if (botcheck) return;
    setSendFailed(false);
    setErrors({});

    const result = formSchema.safeParse({ fullName, email, message });
    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof FieldErrors;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      const web = settings.delivery === "web3forms";
      const body = web
        ? {
            access_key: settings.accessKey,
            subject: "Portfolio enquiry for Harsh Awasthi",
            name: result.data.fullName,
            email: result.data.email,
            message: result.data.message,
            botcheck,
          }
        : result.data;
      const res = await fetch(web ? "https://api.web3forms.com/submit" : "/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15000),
      });
      const response = await res.json();
      if (!res.ok || (web ? response?.success : response?.sent) !== true) {
        setSendFailed(true);
        return;
      }
      toast({
        title: "Thank you!",
        description: "I'll get back to you as soon as possible.",
        variant: "default",
        className: cn("top-0 mx-auto flex fixed md:top-4 md:right-4"),
      });
      setFullName("");
      setEmail("");
      setMessage("");
    } catch {
      setSendFailed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="min-w-0 mx-auto sm:mt-4"
      onSubmit={handleSubmit}
      aria-busy={loading || direct === null}
      aria-describedby="contact-status"
    >
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" autoComplete="off" />
      <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mb-4">
        <LabelInputContainer>
          <Label htmlFor="fullname">Full name</Label>
          <Input
            id="fullname"
            disabled={!direct || loading}
            autoComplete="name" maxLength={100}
            placeholder="Your Name"
            type="text"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setErrors((p) => ({ ...p, fullName: undefined }));
            }}
          />
          {errors.fullName && (
            <p className="text-sm text-red-500">{errors.fullName}</p>
          )}
        </LabelInputContainer>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            disabled={!direct || loading}
            autoComplete="email" maxLength={254}
            placeholder="you@example.com"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((p) => ({ ...p, email: undefined }));
            }}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email}</p>
          )}
        </LabelInputContainer>
      </div>
      <div className="grid w-full gap-1.5 mb-4">
        <Label htmlFor="content">Your Message</Label>
        <Textarea
          placeholder="Tell me about your project or opportunity."
          id="content"
          disabled={!direct || loading}
          maxLength={4000}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setErrors((p) => ({ ...p, message: undefined }));
          }}
        />
        {errors.message && (
          <p className="text-sm text-red-500">{errors.message}</p>
        )}
        <p id="contact-status" role="status" className="text-sm text-muted-foreground">
          {direct === null
            ? "Checking availability…"
            : direct
              ? settings.delivery === "web3forms"
                ? "Web3Forms forwards your name, email and message to my inbox."
                : "I’ll reply to the email address you enter."
              : "The form is currently unavailable. Please email me directly using the link above."}
        </p>
      </div>
      {sendFailed && (
        <p role="alert" className="mb-4 text-sm">
          Your message couldn’t be sent. Try again or email me directly at {config.email}.
        </p>
      )}
      <Button
        disabled={!direct || loading}
        className="bg-gradient-to-br relative group/btn from-black dark:from-zinc-900 dark:to-zinc-900 to-neutral-600 block dark:bg-zinc-800 w-full text-white rounded-md h-10 font-medium shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:shadow-[0px_1px_0px_0px_var(--zinc-800)_inset,0px_-1px_0px_0px_var(--zinc-800)_inset]"
        type="submit"
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            <p>Please wait</p>
          </div>
        ) : (
          <div className="flex items-center justify-center">
            Send Message
            <ChevronRight className="w-4 h-4 ml-4" />
          </div>
        )}
        <BottomGradient />
      </Button>
    </form>
  );
};

export default ContactForm;

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex flex-col space-y-2 w-full", className)}>
      {children}
    </div>
  );
};

const BottomGradient = () => {
  return (
    <>
      <span className="group-hover/btn:opacity-100 block transition duration-500 opacity-0 absolute h-px w-full -bottom-px inset-x-0 bg-gradient-to-r from-transparent via-brand to-transparent" />
      <span className="group-hover/btn:opacity-100 blur-sm block transition duration-500 opacity-0 absolute h-px w-1/2 mx-auto -bottom-px inset-x-10 bg-gradient-to-r from-transparent orange-400 to-transparent" />
    </>
  );
};
