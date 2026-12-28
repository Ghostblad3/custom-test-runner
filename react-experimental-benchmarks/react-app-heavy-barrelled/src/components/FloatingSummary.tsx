import { Typography } from '@mui/material';
import { Heavy0263 } from '../barrel-components';

export interface FloatingSummaryProps {
  text?: string;
}

export function FloatingSummary({ text = 'FloatingSummary' }: FloatingSummaryProps) {
  return (
    <>
      <Heavy0263 />
      {<Typography>{text}</Typography>}
    </>
  );
}
