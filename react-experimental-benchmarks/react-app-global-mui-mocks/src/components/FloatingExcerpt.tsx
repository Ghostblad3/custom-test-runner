import { Typography } from '@mui/material';

export interface FloatingExcerptProps {
  text?: string;
}

export function FloatingExcerpt({ text = 'FloatingExcerpt' }: FloatingExcerptProps) {
  return <Typography>{text}</Typography>;
}
