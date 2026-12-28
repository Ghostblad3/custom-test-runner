import { Typography } from '@mui/material';

export interface CompactFootnoteProps {
  text?: string;
}

export function CompactFootnote({ text = 'CompactFootnote' }: CompactFootnoteProps) {
  return <Typography>{text}</Typography>;
}
