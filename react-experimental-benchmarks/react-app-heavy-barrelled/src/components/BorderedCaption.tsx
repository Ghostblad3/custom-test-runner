import { Typography } from '@mui/material';
import { Heavy0349 } from '../barrel-components';

export interface BorderedCaptionProps {
  text?: string;
}

export function BorderedCaption({ text = 'BorderedCaption' }: BorderedCaptionProps) {
  return (
    <>
      <Heavy0349 />
      {<Typography>{text}</Typography>}
    </>
  );
}
