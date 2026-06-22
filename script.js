function generateInputs() {

    const n =
    document.getElementById("numProcesses").value;

    const container =
    document.getElementById("processInputs");

    container.innerHTML = "";

    for(let i=1;i<=n;i++){

        container.innerHTML += `
        <div class="process-row">

            <span class="process-label">
                Process P${i}
            </span>

            <input
            type="number"
            id="bt${i}"
            placeholder="Burst Time">

        </div>
        `;
    }
}

function calculateFCFS(){

    const n =
    parseInt(
    document.getElementById("numProcesses").value
    );

    if(!n) return;

    let waiting=[];
    let turnaround=[];

    waiting[0]=0;

    let totalWT=0;
    let totalTAT=0;

    for(let i=1;i<n;i++){

        const prevBT=
        parseInt(
        document.getElementById(`bt${i}`).value
        );

        waiting[i]=waiting[i-1]+prevBT;
    }

    let table=`
    <table>
    <tr>
    <th>Process</th>
    <th>Burst Time</th>
    <th>Waiting Time</th>
    <th>Turnaround Time</th>
    </tr>
    `;

    let gantt=`<div id="gantt">`;

    for(let i=1;i<=n;i++){

        const bt=
        parseInt(
        document.getElementById(`bt${i}`).value
        );

        turnaround[i-1]=
        waiting[i-1]+bt;

        totalWT+=waiting[i-1];
        totalTAT+=turnaround[i-1];

        table+=`
        <tr>
        <td>P${i}</td>
        <td>${bt}</td>
        <td>${waiting[i-1]}</td>
        <td>${turnaround[i-1]}</td>
        </tr>
        `;

        gantt+=`
        <div class="block">
        P${i}<br>
        BT=${bt}
        </div>
        `;
    }

    table+=`</table>`;
    gantt+=`</div>`;

    document.getElementById("result").innerHTML=
    `
    <h2 class="section-title">
    Results
    </h2>

    ${table}

    <div class="stats">

        <div class="stat-card">
            <h3>Average Waiting Time</h3>
            <h2>${(totalWT/n).toFixed(2)}</h2>
        </div>

        <div class="stat-card">
            <h3>Average Turnaround Time</h3>
            <h2>${(totalTAT/n).toFixed(2)}</h2>
        </div>

    </div>

    <h2 class="section-title">
    Gantt Chart
    </h2>

    ${gantt}

    <footer>
        Built by Bhavya Sri • Operating Systems Project
    </footer>
    `;
}