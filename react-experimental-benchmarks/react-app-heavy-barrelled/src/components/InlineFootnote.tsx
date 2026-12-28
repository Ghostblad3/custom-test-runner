import { Typography } from '@mui/material';
import { Heavy0930 } from '../barrel-components';

export interface InlineFootnoteProps {
  text?: string;
}

export function InlineFootnote({ text = 'InlineFootnote' }: InlineFootnoteProps) {
  return (
    <>
      <Heavy0930 />
      {<Typography>{text}</Typography>}
    </>
  );
}
