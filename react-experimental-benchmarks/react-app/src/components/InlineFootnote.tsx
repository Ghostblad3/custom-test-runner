import { Typography } from '@mui/material';

export interface InlineFootnoteProps {
  text?: string;
}

export function InlineFootnote({ text = 'InlineFootnote' }: InlineFootnoteProps) {
  return <Typography>{text}</Typography>;
}
