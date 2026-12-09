type Props = {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  defaultValue?: string;
  errors?: string[];
};

export function Field({ id, name, label, type = "text", autoComplete, defaultValue, errors }: Props) {
  const errId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-900">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-invalid={errors?.length ? true : undefined}
        aria-describedby={errors?.length ? errId : undefined}
        className="mt-1 block w-full rounded-md border border-gray-400 px-3 py-2 text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
      />
      {errors?.length ? (
        <p id={errId} className="mt-1 text-sm text-red-700">
          {errors[0]}
        </p>
      ) : null}
    </div>
  );
}
