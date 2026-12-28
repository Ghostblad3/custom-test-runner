import { Typography } from '@mui/material';
import { Heavy0496 } from '../barrel-components';

export interface GhostSummaryProps {
  text?: string;
}

export function GhostSummary({ text = 'GhostSummary' }: GhostSummaryProps) {
  return (
    <>
      <Heavy0496 />
      {<Typography>{text}</Typography>}
    </>
  );
}
