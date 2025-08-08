'use client';

import React, { useState } from 'react';

const HeaderBottom = () => {
  const flowersNavigationArr = ['Усі квіти', 'Троянди', 'Лілії', 'Півонія', 'Акції'];

  const [isActive, setIsActive] = useState(0);

  return (
    <div className="bg-white mb-7 border-gray-300 border-t-2 h_bottom">
      <nav className="flex justify-center max-w-4xs h_bottom_box">
        <ul className="flex items-center gap-20 nav_list">
          {flowersNavigationArr.map((item, i) => (
            <li
              key={item[i]}
              onClick={() => setIsActive(i)}
              className={`py-1.5 font-bold text-l hover:text-pink-500 transition-colors duration-300 nav__list-item ${
                isActive === i ? 'text-pink-500' : ''
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default HeaderBottom;
