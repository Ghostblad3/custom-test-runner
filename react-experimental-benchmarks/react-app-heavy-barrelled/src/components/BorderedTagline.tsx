import { Typography } from '@mui/material';
import { Heavy0984 } from '../barrel-components';

export interface BorderedTaglineProps {
  text?: string;
}

export function BorderedTagline({ text = 'BorderedTagline' }: BorderedTaglineProps) {
  return (
    <>
      <Heavy0984 />
      {<Typography>{text}</Typography>}
    </>
  );
}
