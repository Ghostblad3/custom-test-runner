import { Typography } from '@mui/material';
import { Heavy0355 } from '../barrel-components';

export interface CompactExcerptProps {
  text?: string;
}

export function CompactExcerpt({ text = 'CompactExcerpt' }: CompactExcerptProps) {
  return (
    <>
      <Heavy0355 />
      {<Typography>{text}</Typography>}
    </>
  );
}
