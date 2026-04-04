import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'Surbhi ji\'s predictions about my career change were spot on. She guided me through a difficult period with such clarity that I felt confident in every decision I made. Truly life-changing!',
    service: 'Career Guidance',
  },
  {
    name: 'Priya Mehta',
    location: 'Delhi',
    rating: 5,
    text: 'I was skeptical at first, but her palmistry reading was incredibly accurate. She identified health concerns I hadn\'t even noticed. Her remedies brought positive changes within weeks.',
    service: 'Palmistry',
  },
  {
    name: 'Ankit Verma',
    location: 'Jaipur',
    rating: 5,
    text: 'The numerology session changed my perspective completely. After following her advice on my business name, I saw remarkable growth. Surbhi ji is genuinely gifted.',
    service: 'Numerology',
  },
  {
    name: 'Sunita Devi',
    location: 'Bangalore',
    rating: 5,
    text: 'Her Vaastu consultation for our new home was detailed and practical. We followed every suggestion and the energy in our house has completely transformed. Highly recommended!',
    service: 'Vaastu Shastra',
  },
  {
    name: 'Mohit Agarwal',
    location: 'Kolkata',
    rating: 5,
    text: 'Surbhi ji predicted my marriage timeline with amazing accuracy. Her guidance helped me find the right match. My family and I are forever grateful for her blessings.',
    service: 'Marriage Prediction',
  },
  {
    name: 'Kavita Joshi',
    location: 'Pune',
    rating: 5,
    text: 'The signature analysis was eye-opening. Small changes she suggested in my signature brought noticeable improvements in my confidence and professional life.',
    service: 'Signature Analysis',
  },
];

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section strip-top strip-position yellow-strip">
      <div className="container">
        <div className="text-center mb-4 mb-sm-5">
          <span className="testimonials-label">What People Say</span>
          <h2 className="head-title">Client Testimonials</h2>
          <p className="testimonials-subtitle">
            Real stories from people whose lives were transformed through astrological guidance
          </p>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          speed={800}
          slidesPerView={1}
          spaceBetween={30}
          breakpoints={{
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
          className="testimonials-swiper"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial-card">
                <div className="testimonial-quote-icon">
                  <i className="fas fa-quote-left"></i>
                </div>
                <p className="testimonial-text">{item.text}</p>
                <div className="testimonial-stars">
                  {[...Array(item.rating)].map((_, i) => (
                    <i key={i} className="fas fa-star"></i>
                  ))}
                </div>
                <div className="testimonial-service">{item.service}</div>
                <div className="testimonial-author">
                  <div className="testimonial-author-initial">
                    {item.name.charAt(0)}
                  </div>
                  <div className="testimonial-author-info">
                    <h4>{item.name}</h4>
                    <span><i className="fas fa-map-marker-alt"></i> {item.location}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialsSection;
