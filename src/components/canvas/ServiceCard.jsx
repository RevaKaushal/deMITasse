// ServiceCard.jsx
import React from 'react';
import { Tilt } from 'react-tilt';
import { motion } from 'framer-motion';
import { fadeIn } from '../../utils/motion';

const ServiceCard = ({ index, title, icon }) => {
  return (
    <Tilt className="xs:w-[250px] w-full">
      <motion.div
        variants={fadeIn("right", "spring", index * 0.5, 0.75)}
        className="w-full rounded-[20px] shadow-card overflow-hidden"
      >
        <div
          options={{
            max: 45,
            scale: 1,
            speed: 450,
          }}
          className="relative bg-tertiary rounded-[20px] min-h-[280px] flex justify-end items-end"
        >
          <img
            src={icon}
            alt={title}
            className="absolute top-0 left-0 w-full h-full object-cover"
          />
          <div className="relative w-full bg-black/60 text-white text-center p-3">
            <h3 className="text-[16px] font-bold">{title}</h3>
          </div>
        </div>
      </motion.div>
    </Tilt>
  );
};

export default ServiceCard;
