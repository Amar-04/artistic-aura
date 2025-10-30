import { useInView } from "@/hooks/use-in-view";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQSection() {
  const heading = useInView({ threshold: 0.3 });
  const accordion = useInView({ threshold: 0.2 });

  const faqs = [
    {
      question: "How long does a tattoo session typically take?",
      answer: "Session duration varies based on size, complexity, and placement. Small tattoos may take 1-2 hours, while larger pieces can require multiple 4-6 hour sessions. During your consultation, we'll provide a detailed timeline for your specific design."
    },
    {
      question: "How should I prepare for my tattoo appointment?",
      answer: "Get a good night's sleep, eat a substantial meal beforehand, and stay hydrated. Avoid alcohol for 24 hours prior. Wear comfortable clothing that provides easy access to the area being tattooed. Bring a valid ID and any reference images for your design."
    },
    {
      question: "What is your deposit and cancellation policy?",
      answer: "We require a deposit to secure your appointment, which goes toward your final tattoo cost. Deposits are non-refundable but can be applied to a rescheduled appointment with at least 48 hours notice. Last-minute cancellations will forfeit the deposit."
    },
    {
      question: "Do you offer touch-ups?",
      answer: "Yes! We offer one complimentary touch-up within the first year after your tattoo heals, as long as proper aftercare was followed. Additional touch-ups are available at a reduced rate."
    },
    {
      question: "Can I bring my own design?",
      answer: "Absolutely! We welcome custom designs and reference images. Our artists will work with you to refine your concept and ensure it translates well as a tattoo. We can also create completely original designs based on your ideas."
    },
    {
      question: "How do I care for my new tattoo?",
      answer: "Keep the area clean and moisturized, avoid direct sunlight, and don't submerge it in water for 2-3 weeks. We'll provide detailed aftercare instructions and recommend specific products. Proper aftercare is crucial for optimal healing and color retention."
    }
  ];

  return (
    <section className="py-20 md:py-32 px-4 bg-card">
      <div className="max-w-4xl mx-auto">
        <div ref={heading.ref} className="text-center mb-16">
          <h2 
            className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight transition-all duration-1000 ${
              heading.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            data-testid="text-faq-title"
          >
            Frequently Asked Questions
          </h2>
          <p 
            className={`text-muted-foreground text-lg max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
              heading.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Everything you need to know about getting inked at Artistic Aura
          </p>
        </div>

        <div 
          ref={accordion.ref}
          className={`transition-all duration-1000 ${
            accordion.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger 
                  className="text-left hover:no-underline"
                  data-testid={`faq-question-${index}`}
                >
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent 
                  className="text-muted-foreground leading-relaxed"
                  data-testid={`faq-answer-${index}`}
                >
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
