import { Typography } from '@mui/material';

export interface CompactExcerptProps {
  text?: string;
}

export function CompactExcerpt({ text = 'CompactExcerpt' }: CompactExcerptProps) {
  return <Typography>{text}</Typography>;
}
