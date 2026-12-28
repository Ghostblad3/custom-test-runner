import { Typography } from '@mui/material';
import { Heavy0134 } from '../barrel-components';

export interface BorderedOverlineProps {
  text?: string;
}

export function BorderedOverline({ text = 'BorderedOverline' }: BorderedOverlineProps) {
  return (
    <>
      <Heavy0134 />
      {<Typography>{text}</Typography>}
    </>
  );
}
