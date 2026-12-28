import { Typography } from '@mui/material';
import { Heavy0662 } from '../barrel-components';

export interface SoftFootnoteProps {
  text?: string;
}

export function SoftFootnote({ text = 'SoftFootnote' }: SoftFootnoteProps) {
  return (
    <>
      <Heavy0662 />
      {<Typography>{text}</Typography>}
    </>
  );
}
