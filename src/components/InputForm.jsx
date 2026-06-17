import React, { memo } from 'react';
import { CarbonFormField } from './CarbonFormField.jsx';
import { DIET_OPTIONS, fields } from '../constants/formConfig.js';

/**
 * Renders the carbon profile input form.
 * Delegates each field to `CarbonFormField` and forwards updates through a stable `onChange(name, value)` contract.
 */
export const InputForm = memo(function InputForm({ input, errors, onChange, onReset }) {
  return (
    <form className="panel form" aria-labelledby="profile-form-title">
      <div className="panel__header">
        <h2 id="profile-form-title">Lifestyle inputs</h2>
        <p>All data stays in your browser. Update values to refresh the projections instantly.</p>
      </div>

      <div className="form__grid">
        {fields.map((field) => (
          <CarbonFormField
            key={field.name}
            id={field.name}
            name={field.name}
            label={field.label}
            type={field.type ?? 'number'}
            value={String(input[field.name] ?? '')}
            onChange={onChange}
            error={errors[field.name] ?? ''}
            min={field.min}
            max={field.max}
            step={field.integer ? '1' : 'any'}
            helperText={field.helperText}
            options={field.options}
          />
        ))}
      </div>

      <div className="form__actions">
        <button className="button button--secondary" type="button" onClick={onReset}>Reset defaults</button>
      </div>
    </form>
  );
});

