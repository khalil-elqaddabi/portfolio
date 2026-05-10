import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Mail, User, MessageSquare, Phone } from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    console.log("WORKING");

    emailjs
      .sendForm(
        "service_6m1o9jh",
        "template_xqsn92b",
        form.current,
        "1totlK2bGuF9BmL5u",
      )
      .then((result) => {
        console.log(result.text);

        alert("Message sent successfully!");

        form.current.reset();
      })
      .catch((error) => {
        console.log(error);

        alert(error.text || "Failed to send message.");
      });
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      {/* Background Glow */}{" "}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="flex justify-center items-center gap-3 mb-5">
            <div className="w-10 h-[2px] bg-gradient-to-r from-primary to-secondary" />

            <span className="uppercase tracking-[0.35em] text-xs text-primary">
              06 // CONTACT
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Let’s{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary">
              Connect
            </span>
          </h2>

          <p className="text-white/65 max-w-2xl mx-auto text-lg leading-relaxed">
            Have a project idea, collaboration, or opportunity? Feel free to
            send me a message.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          ref={form}
          onSubmit={sendEmail}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="
        max-w-3xl mx-auto
        glass rounded-[2rem]
        border border-white/10
        p-8 lg:p-10
        shadow-2xl
        flex flex-col gap-6
      "
        >
          {/* Name */}
          <div className="relative">
            <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />

            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="
            w-full h-14 pl-14 pr-5
            rounded-2xl
            bg-white/5
            border border-white/10
            outline-none
            text-white
            placeholder:text-white/35
            focus:border-primary
            transition-all
          "
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="
            w-full h-14 pl-14 pr-5
            rounded-2xl
            bg-white/5
            border border-white/10
            outline-none
            text-white
            placeholder:text-white/35
            focus:border-primary
            transition-all
          "
            />
          </div>

          {/* Message */}
          <div className="relative">
            <MessageSquare className="absolute left-5 top-6 w-5 h-5 text-primary" />

            <textarea
              name="message"
              placeholder="Your Message"
              required
              rows="6"
              className="
            w-full pl-14 pr-5 py-5
            rounded-2xl
            bg-white/5
            border border-white/10
            outline-none
            text-white
            placeholder:text-white/35
            focus:border-primary
            transition-all
            resize-none
          "
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="
          h-14 rounded-2xl
          bg-gradient-to-r from-primary to-secondary
          text-white font-semibold
          hover:scale-[1.02]
          transition-all duration-300
          shadow-[0_0_40px_rgba(139,92,246,0.35)]
        "
          >
            Send Message
          </button>
        </motion.form>

        {/* Contact Info Cards */}
        <div className="max-w-6xl mx-auto mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Email */}
          <a
            href="mailto:khalilelqaddabi9@gmail.com"
            className="
      group relative overflow-hidden
      rounded-[1.7rem]
      border border-white/10
      bg-white/[0.03]
      backdrop-blur-xl
      p-6
      transition-all duration-500
      hover:-translate-y-2
      hover:border-primary/40
      hover:shadow-[0_0_40px_rgba(168,85,247,0.18)]
    "
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 to-secondary/10" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-secondary text-white mb-5">
                <Mail size={22} />
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">Email</h3>

              <p className="text-white/60 break-all">
                khalilelqaddabi9@gmail.com
              </p>
            </div>
          </a>

          {/* Phone */}
          <a
            href="tel:0635022101"
            className="
      group relative overflow-hidden
      rounded-[1.7rem]
      border border-white/10
      bg-white/[0.03]
      backdrop-blur-xl
      p-6
      transition-all duration-500
      hover:-translate-y-2
      hover:border-primary/40
      hover:shadow-[0_0_40px_rgba(168,85,247,0.18)]
    "
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 to-secondary/10" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-secondary text-white mb-5">
                <Phone size={22} />
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">Phone</h3>

              <p className="text-white/60">0635022101</p>
            </div>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/khalilelqa?igsh=MTU0NzJ2em10dzJ0bQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="
      group relative overflow-hidden
      rounded-[1.7rem]
      border border-white/10
      bg-white/[0.03]
      backdrop-blur-xl
      p-6
      transition-all duration-500
      hover:-translate-y-2
      hover:border-primary/40
      hover:shadow-[0_0_40px_rgba(168,85,247,0.18)]
    "
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 to-secondary/10" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-secondary text-white mb-5">
                <FaInstagram size={22} />
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                Instagram
              </h3>

              <p className="text-white/60">@khalilelqa</p>
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/khalil-el-qaddabi-34b8a93aa/"
            target="_blank"
            rel="noopener noreferrer"
            className="
    group relative overflow-hidden
    rounded-[1.7rem]
    border border-white/10
    bg-white/[0.03]
    backdrop-blur-xl
    p-6
    transition-all duration-500
    hover:-translate-y-2
    hover:border-primary/40
    hover:shadow-[0_0_40px_rgba(168,85,247,0.18)]
  "
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 to-secondary/10" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-secondary text-white mb-5">
                <FaLinkedin size={22} />
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                LinkedIn
              </h3>

              <p className="text-white/60 break-all">Khalil El Qaddabi</p>
            </div>
          </a>
          {/* X / Twitter */}
          <a
            href="https://x.com/elqaddabikhalil"
            target="_blank"
            rel="noopener noreferrer"
            className="
    group relative overflow-hidden
    rounded-[1.7rem]
    border border-white/10
    bg-white/[0.03]
    backdrop-blur-xl
    p-6
    transition-all duration-500
    hover:-translate-y-2
    hover:border-primary/40
    hover:shadow-[0_0_40px_rgba(168,85,247,0.18)]
  "
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 to-secondary/10" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-secondary text-white mb-5">
                <FaXTwitter size={20} />
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                X / Twitter
              </h3>

              <p className="text-white/60 break-all">@elqaddabikhalil</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
