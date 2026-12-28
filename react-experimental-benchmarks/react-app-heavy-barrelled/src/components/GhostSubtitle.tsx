import { Typography } from '@mui/material';
import { Heavy0626 } from '../barrel-components';

export interface GhostSubtitleProps {
  text?: string;
}

export function GhostSubtitle({ text = 'GhostSubtitle' }: GhostSubtitleProps) {
  return (
    <>
      <Heavy0626 />
      {<Typography>{text}</Typography>}
    </>
  );
}
