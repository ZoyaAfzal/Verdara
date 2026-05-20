import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/lib/siteConfig";
import { MagneticButton } from "../ui/MagneticButton";
import { Leaf } from "../ui/Leaf";
import { toast } from "sonner";

export function ContactBanner() {
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setPending(false);
    toast.success("Message sent! We'll get back to you soon.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="bg-forest text-cream py-28 md:py-40 px-6 relative overflow-hidden">
      <Leaf className="absolute top-10 right-10 w-40 h-40 text-cream/10" />

      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap gap-3 mb-12">
          {["Eco-friendly", "Custom design", "Expert care"].map((t) => (
            <span
              key={t}
              className="text-[10px] font-mono uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-cream/40 text-cream/80"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-display italic text-[14vw] md:text-[8vw] leading-[0.9]">
              Let's grow
            </h2>
            <p className="font-serif text-3xl md:text-5xl text-cream/85 mt-2 mb-12">
              your garden together.
            </p>

            <div className="space-y-8">
                <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-cream/50 mb-4">Email us at</div>
                    <a href={`mailto:${site.email}`} className="text-2xl md:text-3xl font-display hover:text-sage transition-colors decoration-sage underline underline-offset-8">
                        {site.email}
                    </a>
                </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-16 font-mono text-xs uppercase tracking-widest text-cream/40"
            >
              <span>{site.address}</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 bg-cream/5 backdrop-blur-sm p-8 md:p-12 rounded-[2.5rem] border border-cream/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-cream/60 ml-1">Name</label>
                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="Full name"
                    className="w-full bg-forest-dark/30 border border-cream/10 rounded-2xl px-6 py-4 text-cream placeholder:text-cream/20 focus:outline-none focus:border-sage/50 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-cream/60 ml-1">Email</label>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="email@example.com"
                    className="w-full bg-forest-dark/30 border border-cream/10 rounded-2xl px-6 py-4 text-cream placeholder:text-cream/20 focus:outline-none focus:border-sage/50 transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest text-cream/60 ml-1">Subject</label>
                <select
                  className="w-full bg-forest-dark/30 border border-cream/10 rounded-2xl px-6 py-4 text-cream focus:outline-none focus:border-sage/50 transition-colors appearance-none"
                  name="service"
                >
                  <option className="bg-forest">Garden Design</option>
                  <option className="bg-forest">Maintenance</option>
                  <option className="bg-forest">Sustainable Solutions</option>
                  <option className="bg-forest">Other Inquiries</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest text-cream/60 ml-1">Message</label>
                <textarea
                  required
                  rows={4}
                  name="message"
                  placeholder="Tell us about your garden project..."
                  className="w-full bg-forest-dark/30 border border-cream/10 rounded-2xl px-6 py-4 text-cream placeholder:text-cream/20 focus:outline-none focus:border-sage/50 transition-colors resize-none"
                />
              </div>
              
              <MagneticButton className="w-full bg-cream text-forest py-5 rounded-2xl text-sm font-medium hover:bg-sage hover:text-cream transition-all flex items-center justify-center gap-2">
                {pending ? (
                  <span className="w-5 h-5 border-2 border-forest border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>Send Message <span className="text-lg">→</span></>
                )}
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
