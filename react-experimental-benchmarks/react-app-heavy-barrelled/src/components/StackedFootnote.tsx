import { Typography } from '@mui/material';
import { Heavy0408 } from '../barrel-components';

export interface StackedFootnoteProps {
  text?: string;
}

export function StackedFootnote({ text = 'StackedFootnote' }: StackedFootnoteProps) {
  return (
    <>
      <Heavy0408 />
      {<Typography>{text}</Typography>}
    </>
  );
}
