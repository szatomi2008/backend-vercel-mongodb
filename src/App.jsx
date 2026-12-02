import { useEffect, useState } from "react";

export default function App() {
    const [comments, setComments] = useState([]);
    const [text, setText] = useState("");
    const [error, setError] = useState("");

    async function loadComments() {
        const response = await fetch("/api/comments");
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not load comments");
        }

        setComments(data);
    }

    async function addComment(event) {
        event.preventDefault();
        setError("");

        try {
            const response = await fetch("/api/comments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Could not save comment");
            }

            setText("");
            await loadComments();
        } catch (requestError) {
            setError(requestError.message);
        }
    }

    useEffect(() => {
        loadComments().catch((requestError) => setError(requestError.message));
    }, []);

    return (
        <main>
            <h1>Comments</h1>

            <form onSubmit={addComment}>
                <input
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    placeholder="Write a comment"
                    maxLength={1000}
                    required
                />
                <button type="submit">Add</button>
            </form>

            {error && <p role="alert">{error}</p>}

            <ul>
                {comments.map((comment) => (
                    <li key={comment.id}>{comment.text}</li>
                ))}
            </ul>
        </main>
    );
}
