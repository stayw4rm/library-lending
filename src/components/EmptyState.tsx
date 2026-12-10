interface EmptyStateProps {
    title: string;
    message?: string;
}

export default function EmptyState({title, message}:EmptyStateProps) {
    (
        <div className="empty-state">
            <h2>{title}</h2>
            {message && <p>{message}</p>}
        </div>
    );
}