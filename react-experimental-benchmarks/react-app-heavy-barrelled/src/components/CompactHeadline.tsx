import { Typography } from '@mui/material';
import { Heavy0884 } from '../barrel-components';

export interface CompactHeadlineProps {
  text?: string;
}

export function CompactHeadline({ text = 'CompactHeadline' }: CompactHeadlineProps) {
  return (
    <>
      <Heavy0884 />
      {<Typography>{text}</Typography>}
    </>
  );
}
