import { Typography } from '@mui/material';
import { Heavy0210 } from '../barrel-components';

export interface FloatingFootnoteProps {
  text?: string;
}

export function FloatingFootnote({ text = 'FloatingFootnote' }: FloatingFootnoteProps) {
  return (
    <>
      <Heavy0210 />
      {<Typography>{text}</Typography>}
    </>
  );
}
