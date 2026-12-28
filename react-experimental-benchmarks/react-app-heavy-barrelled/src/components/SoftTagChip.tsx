import { Chip } from '@mui/material';
import { Heavy0399 } from '../barrel-components';

export interface SoftTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftTagChip({ label = 'SoftTagChip', onDelete }: SoftTagChipProps) {
  return (
    <>
      <Heavy0399 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
