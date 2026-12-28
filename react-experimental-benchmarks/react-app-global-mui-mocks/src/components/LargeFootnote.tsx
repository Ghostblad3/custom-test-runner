import { Typography } from '@mui/material';

export interface LargeFootnoteProps {
  text?: string;
}

export function LargeFootnote({ text = 'LargeFootnote' }: LargeFootnoteProps) {
  return <Typography>{text}</Typography>;
}
