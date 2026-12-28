import { Typography } from '@mui/material';
import { Heavy0068 } from '../barrel-components';

export interface GhostEyebrowProps {
  text?: string;
}

export function GhostEyebrow({ text = 'GhostEyebrow' }: GhostEyebrowProps) {
  return (
    <>
      <Heavy0068 />
      {<Typography>{text}</Typography>}
    </>
  );
}
