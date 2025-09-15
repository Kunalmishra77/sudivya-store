import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const testimonials = [
  {
    name: "Amit Sharma",
    feedback:
      "Amazing quality products and super fast delivery. Highly recommended!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Priya Verma",
    feedback: "I loved the customer service. Very helpful and supportive team!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Rahul Singh",
    feedback: "Best online shopping experience I ever had. Will shop again!",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Neha Kapoor",
    feedback: "Very smooth checkout process and premium product quality.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Amit Sharma",
    feedback:
      "Amazing quality products and super fast delivery. Highly recommended!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Priya Verma",
    feedback: "I loved the customer service. Very helpful and supportive team!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Rahul Singh",
    feedback: "Best online shopping experience I ever had. Will shop again!",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Neha Kapoor",
    feedback: "Very smooth checkout process and premium product quality.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const TestimonialSection: React.FC = () => {
  return (
    <section className="testimonial-section py-5 bg-light">
      <div className="container text-center">
        <h2 className="mb-5">What Our Customers Say</h2>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1.2}
          centeredSlides={true}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 1.5 },
            1024: { slidesPerView: 2.2 },
          }}
          className="testimonial-swiper"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial-card card shadow-sm p-4 h-100 border-0 text-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="rounded-circle mx-auto mb-3"
                  style={{ width: "90px", height: "90px", objectFit: "cover" }}
                />
                <p className="mb-3 fst-italic">“{item.feedback}”</p>
                <h6 className="fw-bold">{item.name}</h6>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialSection;
