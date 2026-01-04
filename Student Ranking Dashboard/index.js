const students = []

const table = document.querySelector('#studentTable')
const nameInput = document.querySelector('#nameInput')
const scoreInput = document.querySelector('#scoreInput')
const addBtn = document.querySelector('#addBtn')
const sortBtn = document.querySelector('#sortBtn')
const searchInput = document.querySelector('#search')

// localStorage.getItem(name,score)
function displayStudents(list) {


    for (let i = table.rows.length - 1; i >= 1; i--) {
        table.deleteRow(i)
        //deleteRow()=>removes the repeated row in thi 
    }


    for (let i = 0; i < list.length; i++) {


        let row = document.createElement("tr")


        let nameCell = document.createElement("td");
        nameCell.textContent = list[i].name


        let scoreCell = document.createElement("td")
        scoreCell.textContent = list[i].score


        row.appendChild(nameCell)
        row.appendChild(scoreCell)


        table.appendChild(row)
    }
}



addBtn.addEventListener("click", () => {
    const name = nameInput.value.trim()
    const score = scoreInput.value

    if (name === "" || score === "") {
        alert("Enter both name & score")
        return
    }

    let student = {}
    student.name = name
    student.score = Number(score)

    students.push(student);

    displayStudents(students)

    nameInput.value = ""
    scoreInput.value = ""

    // localStorage.setItem(name,score)
})


sortBtn.addEventListener("click", () => {
    students.sort((a, b) => b.score - a.score)
    displayStudents(students)
})


searchInput.addEventListener("input", () => {
    const text = searchInput.value.toLowerCase()
    const filtered = students.filter(s =>
        s.name.toLowerCase().includes(text)
    )
    displayStudents(filtered)
})
