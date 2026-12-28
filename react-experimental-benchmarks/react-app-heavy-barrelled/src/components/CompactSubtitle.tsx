import { Typography } from '@mui/material';
import { Heavy0473 } from '../barrel-components';

export interface CompactSubtitleProps {
  text?: string;
}

export function CompactSubtitle({ text = 'CompactSubtitle' }: CompactSubtitleProps) {
  return (
    <>
      <Heavy0473 />
      {<Typography>{text}</Typography>}
    </>
  );
}
