import { Typography } from '@mui/material';

export interface LargeExcerptProps {
  text?: string;
}

export function LargeExcerpt({ text = 'LargeExcerpt' }: LargeExcerptProps) {
  return <Typography>{text}</Typography>;
}
