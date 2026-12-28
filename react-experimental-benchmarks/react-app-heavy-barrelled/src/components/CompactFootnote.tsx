import { Typography } from '@mui/material';
import { Heavy0146 } from '../barrel-components';

export interface CompactFootnoteProps {
  text?: string;
}

export function CompactFootnote({ text = 'CompactFootnote' }: CompactFootnoteProps) {
  return (
    <>
      <Heavy0146 />
      {<Typography>{text}</Typography>}
    </>
  );
}
