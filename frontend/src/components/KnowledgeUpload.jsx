
import { useState } from "react";
import axios from "axios";

function KnowledgeUpload() {

    const [source, setSource] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const addKnowledge = async (e) => {

        e.preventDefault();

        if (
            !source.trim() ||
            !content.trim() ||
            loading
        ) return;

        setLoading(true);
        setStatus("");

        try {
            const response = await axios.post(
                "http://localhost:5000/api/knowledge",
                {
                    source,
                    content
                }
            );

            setStatus(
                response.data.message +
                " - Chunks: " +
                response.data.totalChunks
            );

            setSource("");
            setContent("");

        } catch (error) {

            setStatus(
                error.response?.data?.message ||
                "Upload failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            className="knowledge-form"
            onSubmit={addKnowledge}
        >
            <h4>Add Knowledge</h4>

            <input
                placeholder="Document name"
                value={source}
                onChange={(e) =>
                    setSource(e.target.value)
                }
                required
            />

            <textarea
                placeholder="Paste document content..."
                value={content}
                onChange={(e) =>
                    setContent(e.target.value)
                }
                rows={5}
                required
            />

            <button disabled={loading}>
                {loading ? "Processing..." : "Add Document"}
            </button>

            {status && <small>{status}</small>}

        </form>
    );
}

export default KnowledgeUpload;
