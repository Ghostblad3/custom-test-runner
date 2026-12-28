import { Typography } from '@mui/material';

export interface SubtleFootnoteProps {
  text?: string;
}

export function SubtleFootnote({ text = 'SubtleFootnote' }: SubtleFootnoteProps) {
  return <Typography>{text}</Typography>;
}
