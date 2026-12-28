import { Typography } from '@mui/material';

export interface DenseHeadingProps {
  text?: string;
}

export function DenseHeading({ text = 'DenseHeading' }: DenseHeadingProps) {
  return <Typography>{text}</Typography>;
}
