import { Typography } from '@mui/material';

export interface FloatingHeadingProps {
  text?: string;
}

export function FloatingHeading({ text = 'FloatingHeading' }: FloatingHeadingProps) {
  return <Typography>{text}</Typography>;
}
