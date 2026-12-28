import { Typography } from '@mui/material';

export interface StackedExcerptProps {
  text?: string;
}

export function StackedExcerpt({ text = 'StackedExcerpt' }: StackedExcerptProps) {
  return <Typography>{text}</Typography>;
}
