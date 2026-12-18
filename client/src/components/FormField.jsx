import React from 'react';

const FormField = ({
  labelName,
  type,
  name,
  placeholder,
  value,
  handleChange,
  isSurpriseMe,
  handleSurpriseMe,
  multiline = false,
}) => {
  const sharedProps = {
    id: name,
    name,
    placeholder,
    value,
    onChange: handleChange,
    required: true,
    className:
      'w-full rounded-2xl border border-white/[0.09] bg-white/[0.035] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#d8ff3e]/50 focus:bg-white/[0.055]',
  };

  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <label htmlFor={name} className="text-xs font-medium uppercase tracking-[0.14em] text-white/55">
          {labelName}
        </label>
        {isSurpriseMe && (
          <button
            type="button"
            onClick={handleSurpriseMe}
            className="text-xs font-medium text-[#d8ff3e] transition hover:text-[#e9ff90]"
          >
            Surprise me
          </button>
        )}
      </div>
      {multiline ? (
        <textarea {...sharedProps} rows={5} />
      ) : (
        <input {...sharedProps} type={type} />
      )}
    </div>
  );
};

export default FormField;
