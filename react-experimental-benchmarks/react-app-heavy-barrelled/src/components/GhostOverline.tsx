import { Typography } from '@mui/material';
import { Heavy0835 } from '../barrel-components';

export interface GhostOverlineProps {
  text?: string;
}

export function GhostOverline({ text = 'GhostOverline' }: GhostOverlineProps) {
  return (
    <>
      <Heavy0835 />
      {<Typography>{text}</Typography>}
    </>
  );
}
