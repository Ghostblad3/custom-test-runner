import { Typography } from '@mui/material';
import { Heavy0525 } from '../barrel-components';

export interface BorderedBylineProps {
  text?: string;
}

export function BorderedByline({ text = 'BorderedByline' }: BorderedBylineProps) {
  return (
    <>
      <Heavy0525 />
      {<Typography>{text}</Typography>}
    </>
  );
}
