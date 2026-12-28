import { Typography } from '@mui/material';

export interface BorderedFootnoteProps {
  text?: string;
}

export function BorderedFootnote({ text = 'BorderedFootnote' }: BorderedFootnoteProps) {
  return <Typography>{text}</Typography>;
}
