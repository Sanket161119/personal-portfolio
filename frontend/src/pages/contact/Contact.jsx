import Loader from "../../components/loader/Loader";
import Notification from "../../components/notification/Notification";
import { useState } from "react";
import { useSelector } from "react-redux";
import globalNetwork from "../../assets/images/global_nw_hub.png";
import { BriefcaseBusiness, Layers, MessageCircle, Send, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import appService from "../../services/appService";

const Contact = () => {
  const [ formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    category: "",
  });
  const { openNotification, contextHolder } = Notification();
  const isLoading = useSelector((state) => state.services.loader);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextData = { ...formData, [name]: value };

    setFormData(nextData);

    if (errors[name]) {
      const fieldError = validateForm(nextData)[name];
      setErrors((prev) => {
        const updated = {...prev};
        if (fieldError) updated[name] = fieldError;
        else delete updated[name];
        return updated;         
      })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      const response = await appService.sendContact(formData);

      if (response.status !== "success") {
        throw new Error("Server did not accept the message.");
      }

      openNotification("success", "Message accepted", response.message);
      setFormData({ name: "", email: "", message: "", category: "" });
    } catch (error) {
      openNotification("error", "Submission failed", error.message);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const validateForm = (data) => {
    const nextErrors = {};

    if (!data.category) nextErrors.category = "Choose a category.";
    if (!data.name.trim()) nextErrors.name = "Enter your name.";
    if (!data.email.trim()) nextErrors.email = "Enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = "Enter a valid email.";
    }
    if (!data.message.trim()) nextErrors.message = "Enter a message.";

    return nextErrors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("shettysankshetty@gmail.com");
      openNotification("success", "Email copied", "You can now paste it.");
    } catch {
      openNotification("error", "Copy failed", "Please try again.");
    }
  }

  return (
    <>
      {contextHolder}
      <Loader  isLoading={isLoading}/>
      <main className="mx-auto items-center max-w-7xl grid w-full gap-12 px-6 py-16 lg:grid-cols-2 lg:items-start lg:px-14">
        <section>
          <p className="mb-6 flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-violet-300">
            <span aria-hidden="true" className="h-px w-7 bg-violet-300/70" />
            Contact
          </p>
          <h1 className="text-[clamp(2.75rem,5.2vw,4.75rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-white">
            Let&apos;s <span className="text-violet-300">talk</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            Have a frontend role in mind, a project to discuss, or a question about my work?
          </p>
          <img
            src={globalNetwork}
            alt="Global connections centered on Bengaluru, India"
            className="mt-8 w-full"
          />
        </section>
        <form
          className="rounded-2xl border border-white/10 bg-white/5 p-6" noValidate
          onSubmit={handleSubmit}
        >
          <h2 className="text-xl font-semibold text-white">Send a message</h2>
          <fieldset className="mt-6">
            <legend className="text-sm font-medium text-slate-200">
              What&apos;s this about?
            </legend>

            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {[
                {
                  value: "job",
                  label: "Job opportunity",
                  Icon: BriefcaseBusiness,
                },
                { value: "project", label: "Project", Icon: Layers },
                {
                  value: "hello",
                  label: "Just saying hi",
                  Icon: MessageCircle,
                },
              ].map(({ value, label, Icon }) => (
                <label key={value} className="cursor-pointer">
                  <Input
                    className="peer sr-only"
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={errors.category ? "category-error" : undefined}
                    type="radio"
                    name="category"
                    value={value}
                    checked={formData.category === value}
                    onChange={handleChange}
                    required
                  />
                  <span className="flex h-full items-center justify-center gap-2 rounded-xl border border-slate-600 px-3 py-3 text-sm text-slate-200 transition-colors peer-checked:border-violet-300 peer-checked:bg-violet-300/15 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-violet-300">
                    <Icon aria-hidden="true" size={18} />
                    {label}
                  </span>
                </label>
              ))}
              {errors.category && (
                    <p id="category-error" className="mt-1 text-sm text-rose-400" >{errors.category}</p>
                  )}
            </div>
          </fieldset>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-200"
              >
                Name
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                className="mt-2 w-full rounded-lg border border-white/10 bg-transparent dark:bg-transparent px-4 py-3 text-white outline-none focus-visible:border-violet-300 focus-visible:ring-violet-300/50"
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                required
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-sm text-rose-400">{errors.name}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-200"
              >
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                className="mt-2 w-full rounded-lg border border-white/10 bg-transparent dark:bg-transparent px-4 py-3 text-white outline-none focus-visible:border-violet-300 focus-visible:ring-violet-300/50"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                required
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-sm text-rose-400">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-slate-200"
            >
              Message
            </label>
            <Textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell me about your project..."
              className="mt-2 w-full rounded-lg border border-white/10 bg-transparent dark:bg-transparent px-4 py-3 text-white outline-none focus-visible:border-violet-300 focus-visible:ring-violet-300/50"
              value={formData.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              required
            />
            {errors.message && (
              <p id="message-error" className="mt-1 text-sm text-rose-400">{errors.message}</p>
            )}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Button
                type="button"
                className="h-12 rounded-lg  border-none bg-transparent px-5 text-sm font-medium text-slate-100 hover:bg-none focus-visible:ring-violet-300/50 hover:bg-transparent hover:text-violet-300"
                onClick={handleCopyEmail}
              >
                <Copy size={16} aria-hidden="true" />
                Copy email
              </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-12 rounded-lg bg-violet-300 px-5 text-sm font-semibold text-[#17122c] hover:bg-violet-200 focus-visible:ring-violet-300/50"
          >
            {isSubmitting ? "Sending..." : "Send message"} <Send aria-hidden="true" size={16} />
          </Button>
          </div>
        </form>
      </main>
    </>
  );
}

export default Contact