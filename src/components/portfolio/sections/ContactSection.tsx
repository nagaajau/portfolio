import { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-4 text-accent">Looking for New Opportunities</h2>
        <p className="text-muted-foreground text-lg">
          I’m a passionate student eager to contribute and grow in a professional role.
        </p>
      </div>

      <div className="grid md:grid-cols-1 gap-10">
        {/* Contact Form */}
        {/* <div className="bg-secondary/20 rounded-lg p-6 border border-border">
          <h3 className="text-xl font-semibold mb-4 text-primary">Send a Message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:border-primary focus:outline-none transition-colors"
                required
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:border-primary focus:outline-none transition-colors"
                required
              />
            </div>
            <div>
              <input
                type="text"
                name="subject"
                placeholder="Project Subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:border-primary focus:outline-none transition-colors"
                required
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Tell me about your strategic vision..."
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:border-primary focus:outline-none transition-colors resize-none"
                required
              />
            </div>
            <button type="submit" className="w-full neon-button py-3">
              Send Message
            </button>
          </form>
        </div> */}

        {/* Contact Info */}
        <div className="space-y-6">
          <div className="bg-secondary/20 rounded-lg p-6 border border-border">
            <h3 className="text-xl font-semibold mb-4 text-primary">Get in Touch</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-accent">📧</span>
                <span>polisettynagaajay5103@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-accent">📍</span>
                <span>Vijayawada, India</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-accent">⏰</span>
                <span>Open to full-time opportunities</span>
              </div>
            </div>
          </div>

          {/* <div className="bg-secondary/20 rounded-lg p-6 border border-border">
            <h3 className="text-xl font-semibold mb-4 text-primary">Response Time</h3>
            <p className="text-muted-foreground">
              I usually reply within 2 hours. For urgent messages, please mention it in the subject.
            </p>
          </div> */}

          
        </div>
      </div>
    </div>
  );
};

export default ContactSection;