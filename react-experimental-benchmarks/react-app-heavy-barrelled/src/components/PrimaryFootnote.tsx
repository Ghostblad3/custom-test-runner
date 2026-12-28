import { Typography } from '@mui/material';
import { Heavy0805 } from '../barrel-components';

export interface PrimaryFootnoteProps {
  text?: string;
}

export function PrimaryFootnote({ text = 'PrimaryFootnote' }: PrimaryFootnoteProps) {
  return (
    <>
      <Heavy0805 />
      {<Typography>{text}</Typography>}
    </>
  );
}
