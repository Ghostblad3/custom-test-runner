import { Typography } from '@mui/material';

export interface DenseExcerptProps {
  text?: string;
}

export function DenseExcerpt({ text = 'DenseExcerpt' }: DenseExcerptProps) {
  return <Typography>{text}</Typography>;
}
