import { Typography } from '@mui/material';

export interface PrimaryHeadingProps {
  text?: string;
}

export function PrimaryHeading({ text = 'PrimaryHeading' }: PrimaryHeadingProps) {
  return <Typography>{text}</Typography>;
}
