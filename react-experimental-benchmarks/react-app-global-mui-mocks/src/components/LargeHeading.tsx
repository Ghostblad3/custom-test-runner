import { Typography } from '@mui/material';

export interface LargeHeadingProps {
  text?: string;
}

export function LargeHeading({ text = 'LargeHeading' }: LargeHeadingProps) {
  return <Typography>{text}</Typography>;
}
