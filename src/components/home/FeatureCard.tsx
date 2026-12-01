import type { ReactElement } from 'react';

interface FeatureCardProps {
  imgPath: string;
  title: string;
  description: string;
}

export default function FeatureCard({
  imgPath,
  title,
  description,
}: FeatureCardProps): ReactElement {
  return (
    <div className='m-4 flex w-80 grow flex-col items-center rounded-lg border-2 p-8 sm:grow-0 dark:border-gray-600'>
      <img className='mb-4 w-48' src={imgPath} />
      <div>
        <div className='mb-4 text-2xl font-bold text-brand-primary'>
          {title}
        </div>
        <div>{description}</div>
      </div>
    </div>
  );
}
