import { useState, useEffect } from "react";
import { db } from "../firebase";
import { addDoc, collection, getDocs } from "firebase/firestore";


export default function Forum() {
const [question, setQuestion] = useState("");
const [list, setList] = useState([]);


const addQuestion = async () => {
await addDoc(collection(db, "forum"), { question });
load();
};


const load = async () => {
const data = await getDocs(collection(db, "forum"));
setList(data.docs.map(d => d.data()));
};


useEffect(() => { load(); }, []);
return (
<div className="box">
<h2>Discussion Forum</h2>
<input onChange={e => setQuestion(e.target.value)} placeholder="Ask doubt" />
<button onClick={addQuestion}>Post</button>
<ul>
{list.map((q, i) => <li key={i}>{q.question}</li>)}
</ul>
</div>
);
}