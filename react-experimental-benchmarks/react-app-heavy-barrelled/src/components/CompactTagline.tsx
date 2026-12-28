import { Typography } from '@mui/material';
import { Heavy0977 } from '../barrel-components';

export interface CompactTaglineProps {
  text?: string;
}

export function CompactTagline({ text = 'CompactTagline' }: CompactTaglineProps) {
  return (
    <>
      <Heavy0977 />
      {<Typography>{text}</Typography>}
    </>
  );
}
