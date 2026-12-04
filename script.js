const input = document.getElementById("fileInput");

input.addEventListener("change", () => {
    const file = input.files[0];

    console.log(file);
});
