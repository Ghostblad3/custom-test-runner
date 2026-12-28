import { Typography } from '@mui/material';
import { Heavy0072 } from '../barrel-components';

export interface BorderedHintProps {
  text?: string;
}

export function BorderedHint({ text = 'BorderedHint' }: BorderedHintProps) {
  return (
    <>
      <Heavy0072 />
      {<Typography>{text}</Typography>}
    </>
  );
}
