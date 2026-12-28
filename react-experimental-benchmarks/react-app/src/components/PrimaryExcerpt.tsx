import { Typography } from '@mui/material';

export interface PrimaryExcerptProps {
  text?: string;
}

export function PrimaryExcerpt({ text = 'PrimaryExcerpt' }: PrimaryExcerptProps) {
  return <Typography>{text}</Typography>;
}
