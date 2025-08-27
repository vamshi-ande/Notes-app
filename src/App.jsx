import React, { useState } from "react";
import addIcon from './assets/add-icon.svg';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import editIcon from './assets/edit-icon.svg';
import deleteIcon from './assets/delete-icon.svg';
import CloseIcon from '@mui/icons-material/Close';

export function Notes() {
    const [input, setInput] = useState({ 
        title: "", 
        content: "" 
    });
    const [inputDataList, setInputDataList] = useState([]);
    const [editData, setEditData] = useState(null); // For editing notes
    const [isEditModalOpen, setEditModalOpen] = useState(false);

    function notesFormHandle(e) {
        e.preventDefault();
        setInputDataList(prev => [...prev, input]);
        setInput({ title: "", content: "" }); // Clear form after adding
    }

    function onChangeInput(e) {
        const { name, value } = e.target;
        setInput(prev => ({
             ...prev, 
             [name]: value }));
        console.log(value);
    }

    function editNote(id) {
        setEditData({ ...inputDataList[id], id });
        setEditModalOpen(true);
    }

    function handleEditChange(e) {
        const { name, value } = e.target;
        setEditData(prev => ({ 
            ...prev, 
            [name]: value 
        }));
    }

    function saveEditNote() {
        setInputDataList(prev =>
            prev.map((item, index) => index === editData.id ? { title: editData.title, content: editData.content } : item)
        );
        setEditModalOpen(false);
    }

    function removeNote(id) {
        setInputDataList(prev => prev.filter((_, index) => index !== id));
    }

    return (
        <section className="notes-main">
            <div className="notes-titile">
                <h1>Notes by <span>Vamshi Ande</span></h1>
            </div>
            <div className="note-form-main">
                <form className="note-form-box" onSubmit={notesFormHandle}>
                    <input
                        name="title"
                        type="text"
                        onChange={onChangeInput}
                        placeholder="Title"
                        value={input.title}
                    />
                    <textarea
                        name="content"
                        onChange={onChangeInput}
                        placeholder="Content"
                        rows="3"
                        value={input.content}
                    />
                    <button type="submit" className="notes-form-btn">
                        <AddCircleIcon />
                    </button>
                </form>
            </div>

            <div className="notes-list">
                <div className="notes-list-container">
                    {inputDataList.map((list, index) => (
                        <div className="notebox" key={index}>
                            <h2>{list.title}</h2>
                            <p>{list.content}</p>
                            <button className="edit-note" onClick={() => editNote(index)}>
                                <img src={editIcon} alt="Edit" />
                            </button>
                            <button className="remove-note" onClick={() => removeNote(index)}>
                                <img src={deleteIcon} alt="Delete" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {isEditModalOpen && (
                <div className="notes-box-details active">
                    
                    <h3>
                        <input
                            name="title"
                            value={editData.title}
                            onChange={handleEditChange}
                            placeholder="Edit Title"
                        />
                    </h3>
                    <p>
                        <textarea
                            name="content"
                            value={editData.content}
                            onChange={handleEditChange}
                            placeholder="Edit Content"
                        >
                        </textarea>
                    </p>
                    <button onClick={saveEditNote}>Save</button>
                </div>
            )}
        </section>
    );
}

