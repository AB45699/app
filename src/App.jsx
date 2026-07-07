import './App.css'
import {useState} from 'react'
import ReactMarkdown from 'react-markdown'

function App() {
  const [prompt, setPrompt] = useState("");
    const [reply, setReply] = useState("no response yet"); //useState("") for reply — holds the text to render.
    const [isLoading, setIsLoading] = useState(false);
    const [conversation, setConversation] = useState([]);

	const handleChange = (e) => {
		setPrompt(e.target.value);
	};

    const handleClick = async () => { //handleClick replaces the inline () => message(prompt) — it's async so it can await the response before updating state.
        setIsLoading(true);

        try {
            const res = await fetch('http://localhost:3001/api/message', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt }),
            });
            const { content } = await res.json();
            setReply(content[0]?.text ?? "no response was returned"); //server returns message.content, which is an array of content blocks (e.g. [{ type: 'text', text: '...' }]), so content[0]?.text pulls out the actual string.
        }
        catch (err) {
            console.log(err)
            setReply("error occurred")
        }
        finally {
            setIsLoading(false)
        }
    }

    return (
        <div>
        <input value={prompt} onChange={handleChange}/>
        <button onClick={handleClick} disabled={!prompt.trim()} >push</button>
        {isLoading ? <p>...loading repsonse </p> : <ReactMarkdown>{reply}</ReactMarkdown>}
        </div>
    )

}

export default App
