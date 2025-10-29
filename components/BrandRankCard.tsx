import React from 'react';
import Card from './Card';

interface BrandRankCardProps {
  rank: number;
  mentions: { name: string; mentions: number }[];
}

const BrandRankCard: React.FC<BrandRankCardProps> = ({ rank, mentions }) => {
  return (
    <Card className="flex flex-col items-center justify-center text-center h-full">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
        Brand Rank
      </h3>
      <p className="text-6xl font-bold text-gray-900 dark:text-white">
        {rank}
      </p>
      <p className="text-sm text-gray-400 mt-1">in AI Platform Searches</p>
      <div className="w-full mt-4">
        <ul className="text-left text-sm text-gray-400">
          {mentions.map((mention, index) => (
            <li key={index} className="flex justify-between items-center py-1">
              <span>{index + 1}. {mention.name}</span>
              <span>{mention.mentions} mentions</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
};

export default BrandRankCard;
