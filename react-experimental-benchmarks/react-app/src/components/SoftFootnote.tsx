import { Typography } from '@mui/material';

export interface SoftFootnoteProps {
  text?: string;
}

export function SoftFootnote({ text = 'SoftFootnote' }: SoftFootnoteProps) {
  return <Typography>{text}</Typography>;
}
