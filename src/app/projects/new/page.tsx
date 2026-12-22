'use client';

import { useActionState, useRef } from 'react';
import {
  createProject,
  type ActionFeedback,
} from '@/app/actions/projectActions';

const INITIAL_FEEDBACK: ActionFeedback = { status: 'idle' };

export default function AddProjectPage() {
  const formRef = useRef<HTMLFormElement>(null);

  const [feedback, runAction, isSubmitting] = useActionState(
    async (prev: ActionFeedback, formData: FormData) => {
      const res = await createProject(prev, formData);
      if (res.status === 'success') {
        formRef.current?.reset();
      }
      return res;
    },
    INITIAL_FEEDBACK
  );

  return (
    <section className="mx-auto max-w-lg px-4 py-8">
      <h1 className="text-2xl font-bold tracking-tight">New Project Entry</h1>

      <form ref={formRef} action={runAction} className="mt-5 space-y-4">
        <label className="block">
          <span className="text-sm font-medium">Project Title</span>
          <input
            name="title"
            type="text"
            placeholder="Enter project name"
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium">Category</span>
          <select
            name="category"
            defaultValue=""
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 bg-white"
          >
            <option value="" disabled>
              Select one
            </option>
            <option value="AI">AI</option>
            <option value="Web">Web</option>
            <option value="Fullstack">Fullstack</option>
          </select>
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Project'}
        </button>
      </form>

      {feedback.status === 'error' && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-600">
          {feedback.message}
        </p>
      )}

      {feedback.status === 'success' && (
        <p className="mt-4 text-sm font-medium text-emerald-700">
          {feedback.message}
        </p>
      )}
    </section>
  );
}