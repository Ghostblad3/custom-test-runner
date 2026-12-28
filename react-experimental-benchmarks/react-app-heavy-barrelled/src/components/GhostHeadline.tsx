import { Typography } from '@mui/material';
import { Heavy0039 } from '../barrel-components';

export interface GhostHeadlineProps {
  text?: string;
}

export function GhostHeadline({ text = 'GhostHeadline' }: GhostHeadlineProps) {
  return (
    <>
      <Heavy0039 />
      {<Typography>{text}</Typography>}
    </>
  );
}
