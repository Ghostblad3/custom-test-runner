import { Typography } from '@mui/material';
import { Heavy0450 } from '../barrel-components';

export interface DenseFootnoteProps {
  text?: string;
}

export function DenseFootnote({ text = 'DenseFootnote' }: DenseFootnoteProps) {
  return (
    <>
      <Heavy0450 />
      {<Typography>{text}</Typography>}
    </>
  );
}
