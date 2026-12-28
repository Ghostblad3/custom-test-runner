import { Typography } from '@mui/material';
import { Heavy0791 } from '../barrel-components';

export interface LargeExcerptProps {
  text?: string;
}

export function LargeExcerpt({ text = 'LargeExcerpt' }: LargeExcerptProps) {
  return (
    <>
      <Heavy0791 />
      {<Typography>{text}</Typography>}
    </>
  );
}
