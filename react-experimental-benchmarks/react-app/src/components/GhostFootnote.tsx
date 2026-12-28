import { Typography } from '@mui/material';

export interface GhostFootnoteProps {
  text?: string;
}

export function GhostFootnote({ text = 'GhostFootnote' }: GhostFootnoteProps) {
  return <Typography>{text}</Typography>;
}
