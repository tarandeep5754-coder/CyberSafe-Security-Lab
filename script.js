
function logTest(message) {
    const log = document.getElementById("testLog");

    if (log.children.length === 1 &&
        log.children[0].textContent === "No tests performed yet.") {
        log.innerHTML = "";
    }

    const item = document.createElement("li");
    item.textContent = new Date().toLocaleTimeString() + " - " + message;
    log.prepend(item);
}

function testInput() {
    const value = document.getElementById("taskInput").value;
    const result = document.getElementById("inputResult");

    if (value.trim() === "") {
        result.textContent = "FAILED: Empty input is not allowed.";
        logTest("Input validation rejected empty input.");
    } else if (value.length > 100) {
        result.textContent = "FAILED: Input exceeds the 100-character limit.";
        logTest("Input validation rejected oversized input.");
    } else {
        result.textContent = "PASSED: Input is valid.";
        logTest("Input validation accepted a valid task.");
    }
}

function testAccess() {
    const role = document.getElementById("userRole").value;
    const result = document.getElementById("accessResult");

    if (role === "admin") {
        result.textContent = "PASSED: Administrator role granted access in this simulation.";
        logTest("Administrator access simulation passed.");
    } else {
        result.textContent = "BLOCKED: Normal users cannot access the administrator area.";
        logTest("Access control blocked a normal user.");
    }
}

function saveSample() {
    const sample = {
        task: "Complete security assessment",
        category: "Academic",
        classification: "Fictional sample data"
    };

    localStorage.setItem("cybersafe_sample", JSON.stringify(sample));

    document.getElementById("storageResult").textContent =
        "Sample data saved successfully.";

    logTest("Sample data saved in browser local storage.");
}

function inspectData() {
    const data = localStorage.getItem("cybersafe_sample");

    if (data) {
        document.getElementById("storageResult").textContent =
            JSON.stringify(JSON.parse(data), null, 2);

        logTest("Local storage inspection completed.");
    } else {
        document.getElementById("storageResult").textContent =
            "No sample data found. Run Save Sample Data first.";

        logTest("Storage inspection found no sample data.");
    }
}

function clearSample() {
    localStorage.removeItem("cybersafe_sample");

    document.getElementById("storageResult").textContent =
        "Sample data cleared.";

    logTest("Sample data removed from browser local storage.");
}

console.log("CyberSafe local security lab loaded successfully.");
