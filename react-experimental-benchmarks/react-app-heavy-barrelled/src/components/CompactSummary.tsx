import { Typography } from '@mui/material';
import { Heavy0075 } from '../barrel-components';

export interface CompactSummaryProps {
  text?: string;
}

export function CompactSummary({ text = 'CompactSummary' }: CompactSummaryProps) {
  return (
    <>
      <Heavy0075 />
      {<Typography>{text}</Typography>}
    </>
  );
}
