import { Typography } from '@mui/material';

export interface DenseHeadlineProps {
  text?: string;
}

export function DenseHeadline({ text = 'DenseHeadline' }: DenseHeadlineProps) {
  return <Typography>{text}</Typography>;
}
