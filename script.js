
function toggleDetails(id, button) {

    let details = document.getElementById(id);

    if (details.hidden) {
        details.hidden = false;
        button.textContent = "Hide Details";
    } else {
        details.hidden = true;
        button.textContent = "View Details";
    }

}