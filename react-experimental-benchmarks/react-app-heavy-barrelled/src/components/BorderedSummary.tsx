import { Typography } from '@mui/material';
import { Heavy0414 } from '../barrel-components';

export interface BorderedSummaryProps {
  text?: string;
}

export function BorderedSummary({ text = 'BorderedSummary' }: BorderedSummaryProps) {
  return (
    <>
      <Heavy0414 />
      {<Typography>{text}</Typography>}
    </>
  );
}
