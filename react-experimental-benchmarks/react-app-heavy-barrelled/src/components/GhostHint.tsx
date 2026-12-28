import { Typography } from '@mui/material';
import { Heavy0600 } from '../barrel-components';

export interface GhostHintProps {
  text?: string;
}

export function GhostHint({ text = 'GhostHint' }: GhostHintProps) {
  return (
    <>
      <Heavy0600 />
      {<Typography>{text}</Typography>}
    </>
  );
}
