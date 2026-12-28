import { Typography } from '@mui/material';
import { Heavy0211 } from '../barrel-components';

export interface GhostBylineProps {
  text?: string;
}

export function GhostByline({ text = 'GhostByline' }: GhostBylineProps) {
  return (
    <>
      <Heavy0211 />
      {<Typography>{text}</Typography>}
    </>
  );
}
