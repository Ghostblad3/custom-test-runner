import { Typography } from '@mui/material';
import { Heavy0884 } from '../barrel-components';

export interface GhostFootnoteProps {
  text?: string;
}

export function GhostFootnote({ text = 'GhostFootnote' }: GhostFootnoteProps) {
  return (
    <>
      <Heavy0884 />
      {<Typography>{text}</Typography>}
    </>
  );
}
