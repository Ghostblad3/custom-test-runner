import { Typography } from '@mui/material';
import { Heavy0934 } from '../barrel-components';

export interface CompactHintProps {
  text?: string;
}

export function CompactHint({ text = 'CompactHint' }: CompactHintProps) {
  return (
    <>
      <Heavy0934 />
      {<Typography>{text}</Typography>}
    </>
  );
}
