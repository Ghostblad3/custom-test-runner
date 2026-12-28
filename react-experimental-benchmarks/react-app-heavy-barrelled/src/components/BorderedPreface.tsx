import { Typography } from '@mui/material';
import { Heavy0624 } from '../barrel-components';

export interface BorderedPrefaceProps {
  text?: string;
}

export function BorderedPreface({ text = 'BorderedPreface' }: BorderedPrefaceProps) {
  return (
    <>
      <Heavy0624 />
      {<Typography>{text}</Typography>}
    </>
  );
}
