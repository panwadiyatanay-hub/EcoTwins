import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { defaultInput } from '../data/defaultInput.js';
import { InputForm } from '../components/InputForm.jsx';
import { CarbonFormField } from '../components/CarbonFormField.jsx';
import { validateCarbonInput, validateNumericInput } from '../utils/validation.js';

describe('validation', () => {
  it('clamps invalid values into safe ranges', () => {
    const { values } = validateCarbonInput({
      ...defaultInput,
      dailyCarKm: -10,
      electricityKwhPerDay: 'not-a-number',
      householdSize: 99,
      dietType: 'unknown'
    });

    expect(values.dailyCarKm).toBe(0);
    expect(values.electricityKwhPerDay).toBe(0);
    expect(values.householdSize).toBe(12);
    expect(values.dietType).toBe('omnivore');
  });

  it('renders labeled form controls for accessibility', () => {
    render(React.createElement(InputForm, { input: defaultInput, errors: {}, onChange: () => {}, onReset: () => {} }));

    expect(screen.getByLabelText('Daily car travel (km)')).toBeInTheDocument();
    expect(screen.getByLabelText('Diet pattern')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reset defaults/i })).toBeInTheDocument();
  });

  it('handles custom fallback values and covers infinite/NaN input checks', () => {
    const result = validateNumericInput('invalid', { fallback: NaN });
    expect(result.value).toBeNaN();
    expect(result.error).toBe('Please enter a valid number.');
  });

  it('triggers onChange when form fields are typed in or selected', () => {
    let changedName = '';
    let changedValue = '';
    const handleChange = (name, value) => {
      changedName = name;
      changedValue = value;
    };

    render(React.createElement(InputForm, { input: defaultInput, errors: { dailyCarKm: 'Error message' }, onChange: handleChange, onReset: () => {} }));

    // Test text input change
    const carInput = screen.getByLabelText('Daily car travel (km)');
    fireEvent.change(carInput, { target: { value: '25' } });
    expect(changedName).toBe('dailyCarKm');
    expect(changedValue).toBe('25');

    // Test select selection change
    const dietSelect = screen.getByLabelText('Diet pattern');
    fireEvent.change(dietSelect, { target: { value: 'vegan' } });
    expect(changedName).toBe('dietType');
    expect(changedValue).toBe('vegan');
  });

  it('triggers onReset when the reset button is clicked', () => {
    let resetCalled = false;
    const handleReset = () => {
      resetCalled = true;
    };

    render(React.createElement(InputForm, { input: defaultInput, errors: {}, onChange: () => {}, onReset: handleReset }));

    const resetButton = screen.getByRole('button', { name: /reset defaults/i });
    fireEvent.click(resetButton);
    expect(resetCalled).toBe(true);
  });

  it('renders CarbonFormField directly with empty helperText and error', () => {
    render(React.createElement(CarbonFormField, { id: 'custom-field', label: 'Custom Field', value: 'abc', onChange: () => {} }));
    expect(screen.getByLabelText('Custom Field')).toBeInTheDocument();
    expect(screen.queryByText(/help/i)).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('renders InputForm with an empty input object', () => {
    render(React.createElement(InputForm, { input: {}, errors: {}, onChange: () => {}, onReset: () => {} }));
    const carInput = screen.getByLabelText('Daily car travel (km)');
    expect(carInput.value).toBe('');
  });

  it('validates non-object inputs safely', () => {
    const res1 = validateCarbonInput(42);
    expect(res1.values.dailyCarKm).toBe(0);

    const res2 = validateCarbonInput(null);
    expect(res2.values.dailyCarKm).toBe(0);
  });
});

