import { Typography } from '@mui/material';
import { Heavy0307 } from '../barrel-components';

export interface SubtleFootnoteProps {
  text?: string;
}

export function SubtleFootnote({ text = 'SubtleFootnote' }: SubtleFootnoteProps) {
  return (
    <>
      <Heavy0307 />
      {<Typography>{text}</Typography>}
    </>
  );
}
