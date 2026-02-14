import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './NavyService.css';

const BASE_URL = import.meta.env.BASE_URL;

const NavyService = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Content always visible
  const titleOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 1]);

  // Card rotations for visual interest (subtle to prevent clipping)
  const card1Rotate = useTransform(scrollYProgress, [0, 0.1], [-1.5, -1.5]);
  const card2Rotate = useTransform(scrollYProgress, [0, 0.1], [2, 2]);
  const card3Rotate = useTransform(scrollYProgress, [0, 0.1], [-2, -2]);
  const card4Rotate = useTransform(scrollYProgress, [0, 0.1], [1.5, 1.5]);

  const navyPhotos = [
    { src: `${BASE_URL}navy-submarine.jpg`, alt: 'Submarine at port' },
    { src: `${BASE_URL}navy-portrait.jpg`, alt: 'Navy portrait' },
    { src: `${BASE_URL}about-navy.jpg`, alt: 'Navy service' },
    { src: `${BASE_URL}about-welding.png`, alt: 'Welding work' },
  ];

  const cardRotations = [card1Rotate, card2Rotate, card3Rotate, card4Rotate];

  const roles = [
    {
      title: 'Hull Maintenance Technician (HT)',
      period: '2013 - 2019',
      description: 'Specialized in welding, metal fabrication, and damage control aboard Subamrine Tenders and nuclear submarines.',
      skills: ['Welding & Fabrication', 'Damage Control', 'Shipboard Preservation'],
      vessels: ['USS Michigan (SSGN-727)', 'USS Washington', 'USS Frank Cable', 'USS Emory S. Land'],
    },
    {
      title: 'NDT Inspector (Level II)',
      period: '2019 - 2021',
      description: 'Conducted Non-Destructive Testing inspections at Puget Sound Naval Shipyard Code 135 Lab.',
      skills: ['Visual Testing', 'Magnetic Particle', 'Dye Penetrant'],
      vessels: ['USS Louisiana', 'USS Michigan', 'USS Bremerton'],
    },
  ];

  const stats = [
    { value: '8 Years', label: 'Service' },
    { value: 'E-5', label: 'Petty Officer 2nd Class' },
    { value: 'Secret', label: 'Clearance' },
  ];

  return (
    <section className="navy-service" id="navy" ref={sectionRef}>
      <div className="container">
        <div className="navy-grid">
          <div className="navy-content">
            <motion.h2 style={{ opacity: titleOpacity }}>
              Navy Service
            </motion.h2>

            <motion.div className="navy-text" style={{ opacity: contentOpacity }}>
              <p className="navy-intro">
                Eight years of service in the U.S. Navy shaped my discipline,
                technical expertise, and leadership. From welding critical repairs on submarines
                to conducting precision inspections, I learned that attention to detail isn't
                optional—it's mission-critical.
              </p>

              <div className="navy-roles">
                {roles.map((role, index) => (
                  <div key={index} className="role-card">
                    <div className="role-header">
                      <h4>{role.title}</h4>
                      <span className="role-period">{role.period}</span>
                    </div>
                    <p>{role.description}</p>
                    <div className="role-skills">
                      {role.skills.map((skill, i) => (
                        <span key={i} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                    <div className="role-vessels">
                      <strong>Vessels:</strong> {role.vessels.join(' • ')}
                    </div>
                  </div>
                ))}
              </div>

              <div className="navy-stats">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="navy-images">
            {navyPhotos.map((img, index) => (
              <motion.div
                key={index}
                className="navy-image"
                style={{ rotate: cardRotations[index] }}
              >
                <img src={img.src} alt={img.alt} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NavyService;
