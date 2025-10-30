import Navigation from "@/components/Navigation";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight" 
              data-testid="text-page-title"
              style={{ animation: 'fadeInDown 0.8s ease-out backwards' }}
            >
              Get In Touch
            </h1>
            <p 
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.2s backwards' }}
            >
              Ready to start your tattoo journey? Reach out to us and let's bring your vision to life
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div style={{ animation: 'slideInLeft 0.8s ease-out 0.3s backwards' }}>
              <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>

            <div style={{ animation: 'slideInRight 0.8s ease-out 0.3s backwards' }}>
              <h2 className="text-2xl font-bold mb-6">Visit Our Studio</h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 flex-shrink-0 mt-1 text-muted-foreground" />
                  <div>
                    <h3 className="font-semibold mb-1">Location</h3>
                    <p className="text-muted-foreground" data-testid="text-studio-address">
                      123 Art Street<br />
                      Creative District<br />
                      CA 90210
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 flex-shrink-0 mt-1 text-muted-foreground" />
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <a 
                      href="tel:+15551234567" 
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      data-testid="link-studio-phone"
                    >
                      (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 flex-shrink-0 mt-1 text-muted-foreground" />
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a 
                      href="mailto:info@artisticaura.com" 
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      data-testid="link-studio-email"
                    >
                      info@artisticaura.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 flex-shrink-0 mt-1 text-muted-foreground" />
                  <div>
                    <h3 className="font-semibold mb-1">Hours</h3>
                    <div className="text-muted-foreground space-y-1" data-testid="text-studio-hours">
                      <p>Tuesday - Friday: 11am - 8pm</p>
                      <p>Saturday: 10am - 6pm</p>
                      <p>Sunday - Monday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="aspect-video w-full rounded-lg overflow-hidden border bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.5658788415746!2d-118.39896968478394!3d34.063308280558394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc85670881ab%3A0x4c094ae87c3f0c5!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Artistic Aura studio location map"
                  data-testid="map-studio-location"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <style>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
