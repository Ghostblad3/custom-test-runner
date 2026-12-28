import { Typography } from '@mui/material';
import { Heavy0902 } from '../barrel-components';

export interface LargeFootnoteProps {
  text?: string;
}

export function LargeFootnote({ text = 'LargeFootnote' }: LargeFootnoteProps) {
  return (
    <>
      <Heavy0902 />
      {<Typography>{text}</Typography>}
    </>
  );
}
