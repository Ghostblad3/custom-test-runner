import { Chip } from '@mui/material';
import { Heavy0002 } from '../barrel-components';

export interface SubtleColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleColorChip({ label = 'SubtleColorChip', onDelete }: SubtleColorChipProps) {
  return (
    <>
      <Heavy0002 />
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
