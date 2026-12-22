import { getTestimonials } from "@/lib/db";
import Testimonials from "./Testimonials";

export default function TestimonialsSection() {
  const verifiedTestimonials = getTestimonials().filter((item) => item.isPublished);
  return <Testimonials testimonials={verifiedTestimonials} />;
}
