import { useActionState, useState } from 'react';

type FormState = {
  submitting: boolean;
  success: boolean;
  values?: Record<string, string>;
};

const initialState: FormState = {
  submitting: false,
  success: false,
};

const mockApi = async (values: Record<string, string>) => {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return Boolean(values)
}

export const ActionStateWithReducer = () => {
  const [dirty, setDirty] = useState(false);
  const [state, formAction, isPending] = useActionState(async (
    _prevState: FormState,
    formData: FormData
  ) => {
    const values = Array.from(formData.entries()).reduce<Record<string, string>>(
      (acc, [key, value]) => {
        if (typeof value === 'string') {
          acc[key] = value;
        }
        return acc;
      },
      {}
    );

    setDirty(false)

    await mockApi(values)

    return initialState
  }, initialState);


  return (
    <form action={formAction}>
      <input
        onChange={() => setDirty(true)}
        onReset={() => setDirty(true)}
        name='first'
        defaultValue={state.values?.first}
      />
      <input
        onChange={() => setDirty(true)}
        onReset={() => setDirty(true)}
        name='second'
        defaultValue={state.values?.second}
      />

      <button type='submit' disabled={isPending}>
        {isPending ? 'Sending...' : 'Submit'}
      </button>

      {state.success && <div>{'success'}</div>}
      {dirty && !state.success && !isPending && (
        <div>{'dirty'}</div>
      )}
    </form>
  );
}