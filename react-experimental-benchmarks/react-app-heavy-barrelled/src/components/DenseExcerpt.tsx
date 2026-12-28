import { Typography } from '@mui/material';
import { Heavy0429 } from '../barrel-components';

export interface DenseExcerptProps {
  text?: string;
}

export function DenseExcerpt({ text = 'DenseExcerpt' }: DenseExcerptProps) {
  return (
    <>
      <Heavy0429 />
      {<Typography>{text}</Typography>}
    </>
  );
}
