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
  //DragArea.classList.add("active"); // Add the active class to the drag area
  ShowImage()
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
  event.preventDefault(); // Prevent default behavior
  Myfile = event.dataTransfer.files[0]; // Get the dropped file

  ShowImage();
});

function ShowImage(){
  let fileType = Myfile.type; // Get the file type
  let validExtensions = ["image/jpeg", "image/jpg", "image/png", "image/webp"]; // Valid file types

  if (validExtensions.includes(fileType)) {
    let fileReader = new FileReader(); // Create a new FileReader object
    fileReader.onload = () => {
      const img = document.createElement("img");
      img.src = fileReader.result;
      img.alt = "Uploaded image";
      img.classList.add("preview-image");
      DragArea.replaceChildren(FileInput, img);
    };
    fileReader.readAsDataURL(Myfile); // Read the file as a data URL
  }
  else {
    alert("This is not an image file! Please select an image file."); // Alert the user if the file is not an image
    DragArea.classList.remove("active"); // Remove the active class from the drag area
    DropTitle.textContent = "Drag & Drop"; // Reset the drop title text
  }
}