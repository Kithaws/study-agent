console.log("JS Loaded ✅");

async function generatePlan() {
    try {
        const subjects = document.getElementById("subjects").value
            .split(",")
            .map(s => s.trim())
            .filter(s => s !== "");

        const hours = parseInt(document.getElementById("hours").value);

        if (subjects.length === 0 || !hours) {
            alert("Please enter subjects and hours");
            return;
        }

        const response = await fetch("http://127.0.0.1:8000/plan", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                subjects: subjects,
                total_hours: hours
            })
        });

        const data = await response.json();

        let output = "";
        for (let subject in data.plan) {
            output += subject + " : " + data.plan[subject] + " hours\n";
        }

        document.getElementById("output").innerText = output;

    } catch (error) {
        console.error(error);
        alert("Error connecting to backend");
    }
}

// 🤖 Agent Action
function sendReminder() {
    alert("📢 Reminder: Time to study!");
}