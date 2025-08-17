// import React, { useState } from 'react';

// const Youtube = () => {
//   const [isHovered, setIsHovered] = useState(false);

//   return (
//     <div
//       className="w-[320px] h-[180px] relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {!isHovered ? (
//         <img
//           src="src/assets/youtube.png"
//           alt="Saur YT"
//           className="w-full h-full object-cover"
//         />
//       ) : (
//         <iframe width="560" height="315" src="https://www.youtube.com/embed/OYqYZdwaS_M?si=rRrnaVWk-wESGTY3" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
//       )}
//     </div>
//   );
// };

// export default Youtube;
// // export { HoverVideoCard as Youtube };

import React, { useState } from 'react';

const Youtube = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex flex-col mt-[50px] md:flex-row items-center gap-6 p-4 ml-10">
      <div
        className="w-full md:w-1/2 h-[180px] md:h-[315px] relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {!isHovered ? (
          <img
            src="src/assets/youtube.png"
            alt="DeMITasse CEO"
            className="w-full h-full object-cover rounded-lg"
          />
        ) : (
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/OYqYZdwaS_M?si=rRrnaVWk-wESGTY3&autoplay=1&mute=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        )}
      </div>
      <div className="w-full md:w-1/2 text-center md:text-left">
        <h2 className="text-2xl font-semibold text-white">
          Watch DeMITasse CEO Spill the Power Secrets
        </h2>
        <p className="mt-2 text-gray-300 max-w-md">
          Learn how DeMITasse is transforming energy storage with cutting-edge thermal solutions.
        </p>
      </div>
    </div>
  );
};

export default Youtube;
