function calculateAttendance(){

let present =
document.getElementById("present").value;

let total =
document.getElementById("total").value;

let percentage =
(present/total)*100;

document.getElementById("result")
.innerHTML =
"Attendance: " +
percentage.toFixed(2)+"%";
}
let exams = [
"Math Exam - 10 June",
"Physics Exam - 15 June",
"English Exam - 20 June"
];

let list = document.getElementById("examList");

exams.forEach(exam=>{
   let li=document.createElement("li");
   li.textContent=exam;
   list.appendChild(li);
});
function saveNote(){

let note =
document.getElementById("note").value;

localStorage.setItem(
"studentNote",
note
);

alert("Saved");
}
fetch("jobs.json")
.then(res=>res.json())
.then(data=>{
   console.log(data);
});
function openNotes() {
    window.location.href = "notes.html";
}
function showTakeNotes() {

document.getElementById("content").innerHTML = `
    <textarea id="noteText"
    placeholder="Write your notes here..."
    rows="10"></textarea>

    <br><br>

    <button onclick="saveNote()">
        Save Note
    </button>
`;
}
function saveNote() {

let note =
document.getElementById("noteText").value;

localStorage.setItem(
"studentNote",
note
);

alert("Note Saved Successfully!");
}
function showUploadNotes() {

document.getElementById("content").innerHTML = `
    <input type="file" id="fileUpload">

    <br><br>

    <button onclick="uploadNote()">
        Upload
    </button>
`;
}
function uploadNote() {

let file =
document.getElementById("fileUpload").files[0];

if(!file){
    alert("Please select a file");
    return;
}

alert(file.name + " uploaded successfully!");
}