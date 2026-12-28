import { Chip } from '@mui/material';
import { Heavy0250 } from '../barrel-components';

export interface PrimaryColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryColorChip({ label = 'PrimaryColorChip', onDelete }: PrimaryColorChipProps) {
  return (
    <>
      <Heavy0250 />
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
