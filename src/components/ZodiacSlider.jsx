import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';

const zodiacs = [
  { name: 'Aries', symbol: '♈', dates: 'Mar 21 - Apr 19' },
  { name: 'Taurus', symbol: '♉', dates: 'Apr 20 - May 20' },
  { name: 'Gemini', symbol: '♊', dates: 'May 21 - Jun 20' },
  { name: 'Cancer', symbol: '♋', dates: 'Jun 21 - Jul 22' },
  { name: 'Leo', symbol: '♌', dates: 'Jul 23 - Aug 22' },
  { name: 'Virgo', symbol: '♍', dates: 'Aug 23 - Sep 22' },
  { name: 'Libra', symbol: '♎', dates: 'Sep 23 - Oct 22' },
  { name: 'Scorpio', symbol: '♏', dates: 'Oct 23 - Nov 21' },
  { name: 'Sagittarius', symbol: '♐', dates: 'Nov 22 - Dec 21' },
  { name: 'Capricorn', symbol: '♑', dates: 'Dec 22 - Jan 19' },
  { name: 'Aquarius', symbol: '♒', dates: 'Jan 20 - Feb 18' },
  { name: 'Pisces', symbol: '♓', dates: 'Feb 19 - Mar 20' },
];

const ZodiacSlider = () => {
  return (
    <div className="zodiac-swiper-wrap">
      <Swiper
        modules={[Autoplay, FreeMode]}
        autoplay={{ delay: 0, disableOnInteraction: false }}
        freeMode={{ enabled: true, momentum: false }}
        loop={true}
        speed={2000}
        slidesPerView="auto"
        className="zodiac-swiper"
      >
        {zodiacs.map((zodiac, index) => (
          <SwiperSlide key={index} style={{ width: 'auto' }}>
            <div className="zodiac-item">
              <div className="zodiac-symbol">{zodiac.symbol}</div>
              <div className="zodiac-name">{zodiac.name}</div>
              <div className="zodiac-dates">{zodiac.dates}</div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ZodiacSlider;
