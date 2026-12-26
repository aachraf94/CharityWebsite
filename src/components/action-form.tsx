"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent, type ReactNode } from "react";
import type { ActionState } from "@/lib/action";
import { buttonClass, secondaryButtonClass } from "./ui";

type Props = {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  submitLabel: string;
  secondary?: boolean;
  className?: string;
  children?: ReactNode;
};

export function ActionForm({ action, submitLabel, secondary, className = "space-y-4", children }: Props) {
  const [state, formAction, pending] = useActionState(action, null);
  const formRef = useRef<HTMLFormElement>(null);

  // React resets a form after every action. Submitting by hand keeps the values when there is an error,
  // and the `action` attribute still handles visitors without JavaScript.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} className={className}>
      {children}
      <button className={secondary ? secondaryButtonClass : buttonClass} disabled={pending}>
        {pending ? "Envoi…" : submitLabel}
      </button>
      <div aria-live="polite">
        {state && (
          <div
            className={`rounded-lg p-3 text-sm ${state.ok ? "bg-green-50 text-green-900" : "bg-red-50 text-red-900"}`}
          >
            <p>{state.message}</p>
            {state.errors && (
              <ul className="mt-1 list-inside list-disc">
                {state.errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
