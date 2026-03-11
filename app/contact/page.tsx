"use client"

import { useState } from "react"
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  MessageSquare,
  Clock,
  HelpCircle,
} from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "support@edunovaindia.com",
    description: "Send us an email and we'll respond within 24 hours",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 1800-123-4567",
    description: "Available Mon-Sat, 9 AM - 6 PM IST",
  },
  {
    icon: MapPin,
    title: "Address",
    value: "Sector 62, Noida, UP 201301",
    description: "Visit us at our main office",
  },
]

const faqs = [
  {
    question: "How do I get verified as a tutor?",
    answer: "After signing up as a teacher, navigate to the verification page from your dashboard. Upload the required documents including your ID proof, qualification certificates, and profile photo. Our team will review and verify within 24-48 hours.",
  },
  {
    question: "What are the benefits of upgrading my plan?",
    answer: "Upgraded plans offer increased profile visibility, higher search rankings, featured badges, and more student inquiries. Premium plans can get up to 10x more profile views.",
  },
  {
    question: "How can I contact a tutor?",
    answer: "Once you find a tutor, you can contact them directly through WhatsApp using the link on their profile card. Premium users get priority access to tutor contact information.",
  },
]

export default function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const isValid = name.trim() && email.trim() && subject.trim() && message.trim()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
  }

  return (
    <div className="bg-background px-4 py-16">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center animate-fade-in-up">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
            Have a question or need help? We are here to assist you. Reach out and our team will get back to you promptly.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3 animate-fade-in-up animation-delay-100">
          {contactInfo.map((info) => (
            <div
              key={info.title}
              className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                <info.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-base font-bold text-foreground">{info.title}</h3>
              <p className="text-sm font-medium text-foreground">{info.value}</p>
              <p className="text-xs text-muted-foreground">{info.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-md animate-fade-in-up animation-delay-200 sm:p-8">
              {sent ? (
                <div className="flex flex-col items-center gap-4 py-8 text-center animate-scale-in">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                    <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">Message Sent!</h2>
                  <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                    Thank you for reaching out. Our team will review your message and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setName("")
                      setEmail("")
                      setSubject("")
                      setMessage("")
                    }}
                    className="mt-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-foreground">Send a Message</h2>
                      <p className="text-sm text-muted-foreground">
                        Fill out the form and we will be in touch
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your name"
                          className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                          className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-subject" className="text-sm font-medium text-foreground">
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="What is this about?"
                        className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Describe your question or concern..."
                        className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!isValid || loading}
                      className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-md active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* FAQ Sidebar */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm animate-fade-in-up animation-delay-300">
              <div className="mb-5 flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-bold text-foreground">Quick Answers</h3>
              </div>
              <div className="flex flex-col gap-5">
                {faqs.map((faq) => (
                  <div key={faq.question} className="flex flex-col gap-2">
                    <h4 className="text-sm font-semibold text-foreground">{faq.question}</h4>
                    <p className="text-xs leading-relaxed text-muted-foreground">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Response Time */}
            <div className="mt-4 rounded-2xl border border-primary/20 bg-primary/5 p-5 animate-fade-in-up animation-delay-400">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Fast Response</p>
                  <p className="text-xs text-muted-foreground">
                    We typically respond within 2-4 hours during business hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
