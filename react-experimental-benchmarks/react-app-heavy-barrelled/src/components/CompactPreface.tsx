import { Typography } from '@mui/material';
import { Heavy0331 } from '../barrel-components';

export interface CompactPrefaceProps {
  text?: string;
}

export function CompactPreface({ text = 'CompactPreface' }: CompactPrefaceProps) {
  return (
    <>
      <Heavy0331 />
      {<Typography>{text}</Typography>}
    </>
  );
}
