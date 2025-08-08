import React from 'react';

const HeaderBottom = () => {
  return (
    <div className="bg-white border-gray-300 border-t-2 h_bottom">
      <nav className="flex justify-center max-w-4xs h_bottom_box">
        <ul className="flex items-center gap-20 nav_list">
          <li className="py-1.5 font-bold text-l hover:text-pink-500 transition-colors duration-300 nav__list-item">
            Усі квіти
          </li>
          <li className="py-1.5 font-bold text-l hover:text-pink-500 transition-colors duration-300 nav__list-item">
            Троянди
          </li>
          <li className="py-1.5 font-bold text-l hover:text-pink-500 transition-colors duration-300 nav__list-item">
            Лілії
          </li>
          <li className="py-1.5 font-bold text-l hover:text-pink-500 transition-colors duration-300 nav__list-item">
            Півонія
          </li>
          <li className="py-1.5 font-bold text-l hover:text-pink-500 transition-colors duration-300 nav__list-item">
            Акції
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default HeaderBottom;
