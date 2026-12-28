import { Typography } from '@mui/material';
import { Heavy0306 } from '../barrel-components';

export interface BorderedFootnoteProps {
  text?: string;
}

export function BorderedFootnote({ text = 'BorderedFootnote' }: BorderedFootnoteProps) {
  return (
    <>
      <Heavy0306 />
      {<Typography>{text}</Typography>}
    </>
  );
}
