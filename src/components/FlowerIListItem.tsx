import React from 'react';

interface FlowerProps {
  id: number;
  title: string;
  imageUrl: string;
  price: string;
  type?: string;
}

const FlowerListItem: React.FC<{ flower: FlowerProps }> = ({ flower }) => {
  return (
    <li className="">
      <div className="hover:bg-white p-4 transition-colors duration-300 item-box">
        <img
          src={flower.imageUrl}
          alt={flower.title}
          className="mb-5 max-w-55 max-h-75 flower_img"
        />
        <p className="font-semibold flower_title">{flower.title}</p>
        <p className="font-bold flower_price">{flower.price} ₴</p>
      </div>
    </li>
  );
};

export default FlowerListItem;
