import { Typography } from '@mui/material';

export interface PrimaryFootnoteProps {
  text?: string;
}

export function PrimaryFootnote({ text = 'PrimaryFootnote' }: PrimaryFootnoteProps) {
  return <Typography>{text}</Typography>;
}
