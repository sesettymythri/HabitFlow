<script>

function addHabit() {
    let habitName = prompt("Enter your habit:");

    if (!habitName) return;

    let habitContainer = document.getElementById("habitList");

    let newHabit = document.createElement("div");
    newHabit.className = "habit";

    newHabit.innerHTML = `
        <span>${habitName}</span>
        <button onclick="completeHabit(this)">Done</button>
    `;

    habitContainer.appendChild(newHabit);
}

function completeHabit(btn) {
    btn.innerText = "Done ✓";
    btn.style.background = "gray";
    btn.disabled = true;

    // also grey out whole habit
    btn.parentElement.style.opacity = "0.6";
}

</script>