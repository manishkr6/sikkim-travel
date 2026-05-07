import React, { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";

// ─── Leaflet Map Component (no SSR issues) ────────────────────────────────────
function GangtokMap() {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (mapInstanceRef.current) return; // already initialized

    const initMap = async () => {
      try {
        const L = (await import("leaflet")).default;

        // Fix default marker icons
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
          iconUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          shadowUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        });

        const map = L.map(mapRef.current, {
          center: [27.3389, 88.6065],
          zoom: 13,
          zoomControl: true,
          scrollWheelZoom: false,
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          maxZoom: 19,
        }).addTo(map);

        // Custom icon
        const customIcon = L.divIcon({
          html: `<div style="
            background: #2e8b2e;
            width: 36px;
            height: 36px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: 3px solid white;
            box-shadow: 0 4px 12px rgba(46,139,46,0.5);
          "></div>`,
          className: "",
          iconSize: [36, 36],
          iconAnchor: [18, 36],
        });

        L.marker([27.3389, 88.6065], { icon: customIcon })
          .addTo(map)
          .bindPopup(
            `<div style="font-family:DM Sans,sans-serif;padding:8px">
              <strong style="color:#1a1a1a">Sikkim Unveiled</strong><br/>
              <span style="color:#555;font-size:13px">MG Marg, Gangtok, Sikkim</span>
            </div>`,
          )
          .openPopup();

        mapInstanceRef.current = map;
      } catch (err) {
        console.error("Map init error:", err);
      }
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return <div ref={mapRef} className="w-full h-full rounded-2xl" />;
}

// ─── Contact Info Items ───────────────────────────────────────────────────────
const contactInfo = [
  {
    icon: MapPin,
    title: "Our Office",
    lines: ["MG Marg, Gangtok", "Sikkim 737101, India"],
  },
  {
    icon: Phone,
    title: "Phone & WhatsApp",
    lines: ["+91 98320 12345", "+91 97335 67890"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["hello@sikkimunveiled.com", "bookings@sikkimunveiled.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon – Sat: 9am – 6pm IST", "Sunday: 10am – 3pm IST"],
  },
];

// ─── Main Contact Page ────────────────────────────────────────────────────────
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    district: "",
    travelDate: "",
    groupSize: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const districts = [
    "East Sikkim",
    "West Sikkim",
    "North Sikkim",
    "South Sikkim",
    "Pakyong",
    "Soreng",
    "All Sikkim (Full Tour)",
  ];

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = "Name is required";
    if (!formData.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      e.email = "Invalid email address";
    if (!formData.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate Form
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("sending");

    try {
      // EmailJS Credentials
      const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;

      const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

      const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      // Import EmailJS
      const emailjs = await import("@emailjs/browser");

      // Send Email
      await emailjs.default.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          full_name: formData.name,
          email: formData.email,
          phone: formData.phone || "Not provided",
          subject: formData.subject || "Travel Enquiry",
          district: formData.district || "Not specified",
          travel_date: formData.travelDate || "Not specified",
          group_size: formData.groupSize || "Not specified",
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY,
      );

      // Success State
      setStatus("success");

      // Reset Form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        district: "",
        travelDate: "",
        groupSize: "",
        message: "",
      });

      // Hide Success Message After 5 Seconds
      setTimeout(() => {
        setStatus("idle");
      }, 5000);
    } catch (err) {
      console.error("EmailJS error:", err);

      setStatus("error");

      // Hide Error Message After 5 Seconds
      setTimeout(() => {
        setStatus("idle");
      }, 5000);
    }
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img
          src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/6d/8f/92/img-20201203-165738-largejpg.jpg?w=1200&h=-1&s=1"
          alt="Contact"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 to-slate-950" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="font-body text-forest-400 text-sm tracking-widest uppercase font-medium mb-4">
            We'd Love to Hear From You
          </span>
          <h1 className="section-heading">
            Get in <span className="gradient-text">Touch</span>
          </h1>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {contactInfo.map(({ icon: Icon, title, lines }) => (
            <div
              key={title}
              className="card-glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-forest-500/20 border border-forest-500/30 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-forest-400" />
              </div>
              <h3 className="font-display text-lg text-white mb-2">{title}</h3>
              {lines.map((line) => (
                <p key={line} className="font-body text-white/50 text-sm">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Map + Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Map */}
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-white mb-4">
              Find Us on the <span className="gradient-text">Map</span>
            </h2>
            <p className="font-body text-white/50 text-sm mb-6">
              We're located in the heart of Gangtok on MG Marg, the most
              accessible address in the city.
            </p>
            <div className="h-[450px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <GangtokMap />
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <p className="font-body text-white/40 text-sm mb-3">
                Follow our journey on social media
              </p>
              <div className="flex gap-3">
                {[
                  { Icon: Instagram, label: "@sikkimunveiled", href: "#" },
                  { Icon: Facebook, label: "Sikkim Unveiled", href: "#" },
                  { Icon: Twitter, label: "@sikkimunveiled", href: "#" },
                ].map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-2 bg-white/5 border border-white/10 hover:border-forest-500/50 hover:bg-white/10 text-white/60 hover:text-forest-400 px-4 py-2 rounded-full font-body text-sm transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-white mb-4">
              Send Us a <span className="gradient-text">Message</span>
            </h2>
            <p className="font-body text-white/50 text-sm mb-6">
              Fill in the form below and we'll respond within 24 hours with a
              personalized travel plan.
            </p>

            {/* Success / Error States */}
            {/* Success Message */}
            {status === "success" && (
              <div className="card-glass border-forest-500/40 bg-forest-900/20 rounded-2xl p-5 flex items-start gap-4 mb-6 animate-fadeIn">
                <CheckCircle className="w-8 h-8 text-forest-400 shrink-0 mt-1" />

                <div>
                  <h4 className="font-body font-semibold text-white text-lg">
                    Thank You for Submitting!
                  </h4>

                  <p className="font-body text-white/70 text-sm mt-1 leading-relaxed">
                    Your travel enquiry has been received successfully.
                    <br />
                    We’ll get back to you soon with a personalized response.
                  </p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {status === "error" && (
              <div className="card-glass border-red-500/40 bg-red-900/20 rounded-2xl p-5 flex items-start gap-4 mb-6">
                <AlertCircle className="w-8 h-8 text-red-400 shrink-0 mt-1" />

                <div>
                  <h4 className="font-body font-semibold text-white text-lg">
                    Failed to Send Message
                  </h4>

                  <p className="font-body text-white/60 text-sm mt-1 leading-relaxed">
                    Something went wrong while sending your enquiry. Please try
                    again later or contact us directly.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-white/70 text-sm mb-1.5">
                    Full Name <span className="text-forest-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-white/30 font-body text-sm focus:outline-none focus:bg-white/10 transition-all ${errors.name ? "border-red-500/60" : "border-white/10 focus:border-forest-500/60"}`}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className="block font-body text-white/70 text-sm mb-1.5">
                    Email Address <span className="text-forest-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-white/30 font-body text-sm focus:outline-none focus:bg-white/10 transition-all ${errors.email ? "border-red-500/60" : "border-white/10 focus:border-forest-500/60"}`}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Phone + Subject */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-white/70 text-sm mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98000 00000"
                    className="w-full bg-white/5 border border-white/10 focus:border-forest-500/60 rounded-xl px-4 py-3 text-white placeholder-white/30 font-body text-sm focus:outline-none focus:bg-white/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block font-body text-white/70 text-sm mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Trip enquiry / General"
                    className="w-full bg-white/5 border border-white/10 focus:border-forest-500/60 rounded-xl px-4 py-3 text-white placeholder-white/30 font-body text-sm focus:outline-none focus:bg-white/10 transition-all"
                  />
                </div>
              </div>

              {/* District + Travel Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-white/70 text-sm mb-1.5">
                    District of Interest
                  </label>
                  <select
                    name="district"
                    value={formData.district}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 focus:border-forest-500/60 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:bg-white/10 transition-all appearance-none"
                    style={{ colorScheme: "dark" }}
                  >
                    <option value="" className="bg-slate-900">
                      Select district
                    </option>
                    {districts.map((d) => (
                      <option key={d} value={d} className="bg-slate-900">
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-body text-white/70 text-sm mb-1.5">
                    Planned Travel Date
                  </label>
                  <input
                    type="date"
                    name="travelDate"
                    value={formData.travelDate}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 focus:border-forest-500/60 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:bg-white/10 transition-all"
                    style={{ colorScheme: "dark" }}
                  />
                </div>
              </div>

              {/* Group Size */}
              <div>
                <label className="block font-body text-white/70 text-sm mb-1.5">
                  Group Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Solo",
                    "2 People",
                    "3–5 People",
                    "6–10 People",
                    "10+ People",
                  ].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, groupSize: size }))
                      }
                      className={`px-4 py-2 rounded-full font-body text-sm transition-all duration-200 ${
                        formData.groupSize === size
                          ? "bg-forest-500 text-white border border-forest-500"
                          : "bg-white/5 text-white/50 border border-white/10 hover:border-forest-500/40 hover:text-white"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block font-body text-white/70 text-sm mb-1.5">
                  Your Message <span className="text-forest-400">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your dream Sikkim trip — preferred activities, accommodation style, must-see places, dietary requirements..."
                  rows={5}
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-white/30 font-body text-sm focus:outline-none focus:bg-white/10 transition-all resize-none ${errors.message ? "border-red-500/60" : "border-white/10 focus:border-forest-500/60"}`}
                />
                {errors.message && (
                  <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "sending"}
                className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-body font-semibold text-base transition-all duration-300 ${
                  status === "sending"
                    ? "bg-forest-700 text-white/60 cursor-not-allowed"
                    : "bg-gradient-to-r from-forest-600 to-forest-500 hover:from-forest-500 hover:to-forest-400 text-white hover:shadow-lg hover:shadow-forest-500/30 hover:scale-[1.01]"
                }`}
              >
                {status === "sending" ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>

              <p className="font-body text-white/30 text-xs text-center">
                We typically respond within 24 hours. Your information is never
                shared with third parties.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="py-16 bg-gradient-to-br from-forest-900/20 to-slate-900 border-t border-white/10">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h3 className="font-display text-2xl md:text-3xl text-white mb-3">
            Prefer to Talk Directly?
          </h3>
          <p className="font-body text-white/50 mb-6">
            WhatsApp us for instant responses. Our team is available 7 days a
            week.
          </p>
          <a
            href="https://wa.me/919832012345?text=Hi!%20I'm%20interested%20in%20visiting%20Sikkim%20and%20would%20like%20more%20information."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5a] text-white px-8 py-4 rounded-full font-body font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#25D366]/30"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
