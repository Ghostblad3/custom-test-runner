import { Typography } from '@mui/material';

export interface SoftHeadingProps {
  text?: string;
}

export function SoftHeading({ text = 'SoftHeading' }: SoftHeadingProps) {
  return <Typography>{text}</Typography>;
}
