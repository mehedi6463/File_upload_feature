const DragArea = document.querySelector(".drop-zone");
const FileInput = document.querySelector("#image-file");
const BrowseButton = document.querySelector(".browse-text");
const DropTitle = document.querySelector("#upload-instructions");
let Myfile;

// Event listener for the Browse button click 
BrowseButton.onclick = () => {
  FileInput.click(); // Trigger the file input click event
};

//when the user selects a file using the file input
FileInput.addEventListener("change", function() {
  Myfile = this.files[0];
//   DragArea.classList.add("active");
});

// Event listener for dragover event
DragArea.addEventListener("dragover", (event) => {
  event.preventDefault(); // Prevent default behavior
  DragArea.classList.add("active");
  DropTitle.textContent = "Release to Upload"; // Change the text
});
// Event listener for dragleave event
DragArea.addEventListener("dragleave", (event) => {
  event.preventDefault(); // Prevent default behavior
  DragArea.classList.remove("active");
  DropTitle.textContent = "Drag & Drop"; // Change the text
});

//drag and drop event
DragArea.addEventListener("drop", (event) => {
  Myfile = event.dataTransfer.files[0]; // Get the dropped file
});
