import React from 'react'
import './services.css'
import { BiCheck } from "react-icons/bi";

const Services = () => {
  return (
    <section id='services'>
      <h5>What I Offer</h5>
      <h2>Services</h2>

      <div className="container services__container">
        <article className='service'>
          <div className="service__head">
            <h3>UI/UX Design</h3>
          </div>

          <ul className='service__list'>
            <li>
              <BiCheck className='service__list-icon' />
              <p>Create visually appealing and intuitive user interfaces.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Enhance user experience through thoughtful design strategies.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Optimize user journeys for increased engagement and satisfaction.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Utilize user-centric design principles for effective communication.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Craft wireframes and prototypes to visualize design concepts.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Iterate and refine designs based on user feedback and usability testing.</p>
            </li>
          </ul>
        </article>


        {/* {END OF UI/UX} */}
        <article className='service'>
          <div className="service__head">
            <h3>Web Development</h3>
          </div>

          <ul className='service__list'>
            <li>
              <BiCheck className='service__list-icon' />
              <p>Create dynamic and responsive websites tailored to your needs.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Implement secure and efficient e-commerce solutions.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Optimize websites for seamless user experiences on all devices.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Develop robust web applications to streamline your business processes.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Utilize the latest technologies for cutting-edge solutions.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Ensure cross-browser compatibility for broader reach and accessibility.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Provide ongoing support and maintenance for your web projects.</p>
            </li>
          </ul>
        </article>


        {/* {WEB DEVELOPMENT} */}
        <article className='service'>
          <div className="service__head">
            <h3>Content Creation</h3>
          </div>

          <ul className='service__list'>
            <li>
              <BiCheck className='service__list-icon' />
              <p>Create engaging and compelling content that tells your brand story.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Develop tailored content strategies to resonate with your target audience.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Craft visually appealing and informative multimedia content.</p>
            </li>

            

            <li>
              <BiCheck className='service__list-icon' />
              <p>Manage and curate social media content for impactful online presence.</p>
            </li>

            <li>
              <BiCheck className='service__list-icon' />
              <p>Provide continuous content support and updates for sustained engagement.</p>
            </li>
          </ul>
        </article>


        {/* {END OF CONTENT CREATION} */}
      </div>
    </section>
  )
}

export default Services