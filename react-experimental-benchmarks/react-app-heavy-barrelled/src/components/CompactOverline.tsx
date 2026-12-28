import { Typography } from '@mui/material';
import { Heavy0928 } from '../barrel-components';

export interface CompactOverlineProps {
  text?: string;
}

export function CompactOverline({ text = 'CompactOverline' }: CompactOverlineProps) {
  return (
    <>
      <Heavy0928 />
      {<Typography>{text}</Typography>}
    </>
  );
}
