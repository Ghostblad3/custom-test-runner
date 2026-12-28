import { Typography } from '@mui/material';
import { Heavy0464 } from '../barrel-components';

export interface BorderedEyebrowProps {
  text?: string;
}

export function BorderedEyebrow({ text = 'BorderedEyebrow' }: BorderedEyebrowProps) {
  return (
    <>
      <Heavy0464 />
      {<Typography>{text}</Typography>}
    </>
  );
}
