'use server';

import React from 'react';
import getFlowers from '../../prisma/utils/getFlowers';
import FlowerListItem from './FlowerIListItem';

export default async function FlowerList() {
  const flowers = await getFlowers();

  return (
    <ul className="flex gap-2">
      {flowers.map((flower) => (
        <FlowerListItem key={flower.id} flower={flower} />
      ))}
    </ul>
  );
}
