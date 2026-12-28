import { Typography } from '@mui/material';

export interface DenseFootnoteProps {
  text?: string;
}

export function DenseFootnote({ text = 'DenseFootnote' }: DenseFootnoteProps) {
  return <Typography>{text}</Typography>;
}
