interface LoadingStateProps{
    meesage?: string;
}

export default function LoadingState({message = 'Loading...'}: LoadingStateProps) {
    return <p role="status" aria-live="polite">{message}</p>;
}