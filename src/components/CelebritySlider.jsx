import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';

const celebrities = [
  { name: 'Celebrity 1', image: 'celeb-1.png' },
  { name: 'Celebrity 2', image: 'celeb-2.png' },
  { name: 'Celebrity 3', image: 'celeb-3.png' },
  { name: 'Celebrity 4', image: 'celeb-4.png' },
  { name: 'Celebrity 5', image: 'celeb-5.jpg' },
  { name: 'Celebrity 6', image: 'celeb-6.jpg' },
  { name: 'Celebrity 7', image: 'celeb-7.jpeg' },
  { name: 'Celebrity 8', image: 'celeb-8.jpeg' },
  { name: 'Celebrity 9', image: 'celeb-9.jpeg' },
  { name: 'Celebrity 10', image: 'celeb-10.jpeg' },
  { name: 'Celebrity 11', image: 'celeb-11.jpeg' },
  { name: 'Celebrity 12', image: 'celeb-12.jpeg' },
  { name: 'Celebrity 13', image: 'celeb-13.jpeg' },
];

const CelebritySlider = () => {
  return (
    <section className="marquee-container strip-top strip-position brown-strip">
      <div className="container">
        <h2 className="text-center mb-5 head-title">Trusted by Celebrities</h2>
      </div>
      <Swiper
        modules={[Autoplay, FreeMode]}
        autoplay={{ delay: 0, disableOnInteraction: false }}
        freeMode={{ enabled: true, momentum: false }}
        loop={true}
        speed={4000}
        slidesPerView="auto"
        grabCursor={true}
        className="celebrity-swiper"
      >
        {celebrities.map((celebrity, index) => (
          <SwiperSlide key={index} style={{ width: 'auto' }}>
            <div className="celebrity-item">
              <img
                src={`/src/assets/images/celebrities/${celebrity.image}`}
                alt={celebrity.name}
                className="celebrity-image"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default CelebritySlider;
