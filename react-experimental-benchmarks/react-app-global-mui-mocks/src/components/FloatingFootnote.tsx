import { Typography } from '@mui/material';

export interface FloatingFootnoteProps {
  text?: string;
}

export function FloatingFootnote({ text = 'FloatingFootnote' }: FloatingFootnoteProps) {
  return <Typography>{text}</Typography>;
}
