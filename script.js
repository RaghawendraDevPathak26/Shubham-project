const circle =
document.querySelector(".progress-ring-circle");

const radius = 90;
const circumference = 2 * Math.PI * radius;

circle.style.strokeDasharray = circumference;

function calculateAttendance(){

    const total =
    Number(document.getElementById("total").value);

    const attended =
    Number(document.getElementById("attended").value);

    if(
        total <= 0 ||
        attended < 0 ||
        attended > total
    ){
        alert("Enter valid data");
        return;
    }

    const percentage =
    (attended / total) * 100;

    document.getElementById("percent")
    .innerText =
    percentage.toFixed(1) + "%";

    const offset =
    circumference -
    (percentage / 100) * circumference;

    circle.style.strokeDashoffset = offset;

    const status =
    document.getElementById("status");

    const needed =
    document.getElementById("needed");

    if(percentage >= 75){

        status.className =
        "status-card safe";

        status.innerHTML =
        "✅ Safe Zone";

        needed.innerHTML =
        "Great! Your attendance is above 75%.";

    }
    else{

        status.className =
        "status-card risk";

        status.innerHTML =
        "⚠ Attendance Risk";

        let x =
        Math.ceil(
            (0.75 * total - attended) /
            (1 - 0.75)
        );

        needed.innerHTML =
        `Attend ${x} more classes continuously to reach 75%.`;
    }
}