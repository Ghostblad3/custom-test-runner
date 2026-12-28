import { Typography } from '@mui/material';
import { Heavy0942 } from '../barrel-components';

export interface GhostPrefaceProps {
  text?: string;
}

export function GhostPreface({ text = 'GhostPreface' }: GhostPrefaceProps) {
  return (
    <>
      <Heavy0942 />
      {<Typography>{text}</Typography>}
    </>
  );
}
