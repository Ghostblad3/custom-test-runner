import { Typography } from '@mui/material';

export interface CompactHeadingProps {
  text?: string;
}

export function CompactHeading({ text = 'CompactHeading' }: CompactHeadingProps) {
  return <Typography>{text}</Typography>;
}
