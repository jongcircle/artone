interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  message?: string;
  fullScreen?: boolean;
}

const SIZES = {
  sm: 'h-8 w-8',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
};

export default function LoadingSpinner({
  size = 'md',
  color = 'border-t-blue-600',
  message,
  fullScreen = false,
}: LoadingSpinnerProps) {
  const wrapper = fullScreen
    ? 'flex justify-center items-center min-h-screen'
    : 'flex flex-col justify-center items-center py-12';

  return (
    <div className={wrapper}>
      <div className={`animate-spin rounded-full ${SIZES[size]} border-4 border-gray-300 ${color}`} />
      {message && <p className="mt-2 text-gray-600">{message}</p>}
    </div>
  );
}
