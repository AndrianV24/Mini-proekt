function showMessage() {
    let inputElement = document.getElementById("nameInput");
    let textElement = document.getElementById("greetingText");
    
    let studentName = inputElement.value;

    if (studentName === "") {
        textElement.innerText = "Моля, въведете име";
    } else {
        textElement.innerText = "Здравей, " + studentName;
    }
}

function showPanel() {
    let panelElement = document.getElementById("Panel");
    panelElement.style.display = "block";
}

function hidePanel() {
    let panelElement = document.getElementById("Panel");
    panelElement.style.display = "none";
}

function changeLayer() {
    let layerElement = document.getElementById("layerText");
    layerElement.innerText = "Layer: Rivers";
}