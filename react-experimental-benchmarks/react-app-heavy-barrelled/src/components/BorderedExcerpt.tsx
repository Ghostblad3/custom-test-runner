import { Typography } from '@mui/material';
import { Heavy0219 } from '../barrel-components';

export interface BorderedExcerptProps {
  text?: string;
}

export function BorderedExcerpt({ text = 'BorderedExcerpt' }: BorderedExcerptProps) {
  return (
    <>
      <Heavy0219 />
      {<Typography>{text}</Typography>}
    </>
  );
}
