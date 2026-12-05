const input = document.getElementById("fileInput");

input.addEventListener("change", () => {
    console.log("Change event triggered");

    console.log("Files:", input.files);
    console.log("Number of files:", input.files.length);

    const file = input.files[0];

    if (!file) {
        console.log("No file selected!");
        return;
    }

    console.log("Filename:", file.name);
    console.log("File size:", file.size);
    console.log("File type:", file.type);
});
