import { Typography } from '@mui/material';
import { Heavy0993 } from '../barrel-components';

export interface GhostTaglineProps {
  text?: string;
}

export function GhostTagline({ text = 'GhostTagline' }: GhostTaglineProps) {
  return (
    <>
      <Heavy0993 />
      {<Typography>{text}</Typography>}
    </>
  );
}
