const input = document.getElementById("fileInput");

input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;

    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);

    console.log(bytes);
});
