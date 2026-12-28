import { Typography } from '@mui/material';
import { Heavy0383 } from '../barrel-components';

export interface LargeHeadlineProps {
  text?: string;
}

export function LargeHeadline({ text = 'LargeHeadline' }: LargeHeadlineProps) {
  return (
    <>
      <Heavy0383 />
      {<Typography>{text}</Typography>}
    </>
  );
}
