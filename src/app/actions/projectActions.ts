'use server';

export type ActionFeedback =
  | { status: 'idle' }
  | { status: 'error'; message: string }
  | { status: 'success'; message: string };

const ALLOWED_TRACKS = ['AI', 'Web', 'Fullstack'] as const;

function readField(data: FormData, key: string): string {
  const val = data.get(key);
  return typeof val === 'string' ? val.trim() : '';
}

export async function createProject(
  _prev: ActionFeedback,
  formData: FormData
): Promise<ActionFeedback> {
  const projectTitle = readField(formData, 'title');
  const selectedCategory = readField(formData, 'category');

  if (projectTitle.length < 3) {
    return {
      status: 'error',
      message: 'Title must be at least 3 characters.',
    };
  }

  if (!ALLOWED_TRACKS.includes(selectedCategory as (typeof ALLOWED_TRACKS)[number])) {
    return {
      status: 'error',
      message: 'Please choose a valid category.',
    };
  }

  // Assignment placeholder: DB insert would happen here
  return {
    status: 'success',
    message: `Project "${projectTitle}" registered successfully!`,
  };
}