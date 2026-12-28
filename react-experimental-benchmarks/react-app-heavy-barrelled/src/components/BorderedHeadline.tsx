import { Typography } from '@mui/material';
import { Heavy0810 } from '../barrel-components';

export interface BorderedHeadlineProps {
  text?: string;
}

export function BorderedHeadline({ text = 'BorderedHeadline' }: BorderedHeadlineProps) {
  return (
    <>
      <Heavy0810 />
      {<Typography>{text}</Typography>}
    </>
  );
}
