import { Typography } from '@mui/material';

export interface InlineExcerptProps {
  text?: string;
}

export function InlineExcerpt({ text = 'InlineExcerpt' }: InlineExcerptProps) {
  return <Typography>{text}</Typography>;
}
