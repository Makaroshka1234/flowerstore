import Image from 'next/image';
import { useEffect } from 'react';
import getFlowers from '../../prisma/utils/getFlowers';
import FlowerList from '@/components/FlowerList';

export default function Home() {
  return (
    <main>
      <div className="flex justify-center items-center w-full container">
        <FlowerList />
      </div>
    </main>
  );
}
