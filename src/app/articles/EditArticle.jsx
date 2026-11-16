import { use, useState } from "react"

export function EditArticle() {
    const [title, setTilte] = useState("hello");
    const [markdown, setMarkdown] = useState("")

    function submit() {
        fetch('/api/articles', {
            method: "POST",
            body: JSON.stringify({ title, markdown }),
        });

    }
    return (
        <>
            <div className="text-right mb-8">
                <button className="btn" onClick={() => document.getElementById('editArticle').showModal()}>
                    New article
                </button>
            </div>
            <dialog id="editArticle" className="modal">
                <div className="modal-box">
                    <input value={title} onChange={(e) => setTilte(e.target.value)} type="text" placeholder="Type here" className="input w-full mb-8" />
                    <textarea value={markdown} onChange={(e) => setMarkdown(e.target.value)} className="textarea w-full mb-8" placeholder="Bio"></textarea>
                    <div className="modal-action">
                        <form method="dialog">

                            <button className="btn btn-soft">Close</button>
                        </form>
                        <button className="btn btn-soft btn-primary" onClick={submit}>Publish</button>
                    </div>
                </div>
            </dialog>
        </>
    )

}