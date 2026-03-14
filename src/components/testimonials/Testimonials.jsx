import React from 'react'
import './testimonials.css'
import AVTR1 from '../../assets/avatar1.jpg'
import AVTR2 from '../../assets/avatar2.jpg'
import AVTR3 from '../../assets/avatar3.jpg'
import AVTR4 from '../../assets/avatar4.jpg'

// import Swiper core and required modules
import { Pagination } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';


const data = [
  {
    avatar: AVTR1,
    name: 'Tina Snow',
    review: 'Exceptional work! The Online Marketplace Platform exceeded my expectations. The user experience is seamless, and the features are robust. It significantly improved our online sales, providing a cutting-edge solution for our business.'
  },
  {
    avatar: AVTR2,
    name: 'Shatta Wale',
    review: 'Incredible job on the Task Management Application! It streamlined our workflow and enhanced team collaboration. The intuitive design makes it easy to manage tasks efficiently, fostering a more productive work environment.'
  },
  {
    avatar: AVTR3,
    name: 'Kwame Despite',
    review: 'Kudos on the Portfolio Website Builder! It allowed me to showcase my work professionally. The customization options and ease of use make it an outstanding tool for any portfolio, providing a dynamic and engaging online presence.'
  },
  {
    avatar: AVTR4,
    name: 'Nana Ama McBrown',
    review: 'Impressive Social Media Dashboard! The analytics and visualization features are top-notch. It helped us track our social media performance effectively and make data-driven decisions, contributing to our overall digital strategy.'
  },
]



const Testimonials = () => {
  return (
    <section id='testimonials'>
      <h5>Review from clients</h5>
      <h2>Testimonials</h2>

      <Swiper className="container testimonials__container"  // install Swiper modules
        modules={[Pagination]}
        spaceBetween={40}
        slidesPerView={1}
        pagination={{ clickable: true }}>

        {
          data.map(({ avatar, name, review, }, index) => {
            return (
              <SwiperSlide key={index} className="testimonials">
                <div className="client__avatar">
                  <img src={avatar} />
                </div>
                <h5 className='client__name'>{name}</h5>
                <small className='client__review'>{review}</small>
              </SwiperSlide>
            )
          })
        }


      </Swiper>
    </section>
  )
}

export default Testimonials