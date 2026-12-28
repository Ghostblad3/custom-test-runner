import { Typography } from '@mui/material';

export interface StackedFootnoteProps {
  text?: string;
}

export function StackedFootnote({ text = 'StackedFootnote' }: StackedFootnoteProps) {
  return <Typography>{text}</Typography>;
}
