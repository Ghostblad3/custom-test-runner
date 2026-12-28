import { Typography } from '@mui/material';
import { Heavy0549 } from '../barrel-components';

export interface CompactBylineProps {
  text?: string;
}

export function CompactByline({ text = 'CompactByline' }: CompactBylineProps) {
  return (
    <>
      <Heavy0549 />
      {<Typography>{text}</Typography>}
    </>
  );
}
