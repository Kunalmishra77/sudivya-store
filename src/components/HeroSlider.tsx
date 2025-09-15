import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; // <-- import useNavigate

export default function HeroSlider() {
  const navigate = useNavigate(); // <-- initialize navigate

  const slides = [
    {
      id: 1,
      image: "./images/slide1.jpg",
      title: "Essence of Rose",
      text: "Premium rose dhoop for meditation & positivity.",
    },
    {
      id: 2,
      image: "./images/slide2.jpg",
      title: "Lavender Bliss",
      text: "Calming lavender cones for peaceful evenings.",
    },
    {
      id: 3,
      image: "./images/slide3.jpg",
      title: "Sacred Rituals",
      text: "Traditional havan samagri for purity & devotion.",
    },
    {
      id: 4,
      image: "./images/slide4.jpg",
      title: "Essence of Rose",
      text: "Premium rose dhoop for meditation & positivity.",
    },
    {
      id: 5,
      image: "./images/slide5.jpg",
      title: "Lavender Bliss",
      text: "Calming lavender cones for peaceful evenings.",
    },
    {
      id: 6,
      image: "./images/slide6.png",
      title: "Sacred Rituals",
      text: "Traditional havan samagri for purity & devotion.",
    },
    {
      id: 7,
      image: "./images/slide7.png",
      title: "Sacred Rituals",
      text: "Traditional havan samagri for purity & devotion.",
    },
  ];

  return (
    <div className="hero-slider" style={{ marginTop: "0px" }}>
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        slidesPerView={1}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="position-relative text-center text-light">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-100"
                style={{
                  height: "90vh",
                  objectFit: "cover",
                  filter: "brightness(0.6)",
                }}
              />
              <motion.div
                className="position-absolute top-50 start-50 translate-middle"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                <h1 className="display-4 fw-bold text-gold">{slide.title}</h1>
                <p className="lead">{slide.text}</p>
                <button
                  className="btn btn-lg btn-gold mt-3"
                  onClick={() => navigate("/shop")}
                >
                  Shop Now
                </button>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
