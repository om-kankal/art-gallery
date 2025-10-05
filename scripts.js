// scripts.js

// Function to create an artwork entry and download it as a text file
function saveArtwork(artist, title, description, imageSrc) {
  const artwork = {
    artist: artist,
    title: title,
    description: description,
    imageSrc: imageSrc,
  };

  // Convert the artwork data to a string format
  const artworkData = JSON.stringify(artwork);

  // Create a Blob with the artwork data and trigger a download
  const blob = new Blob([artworkData], { type: 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'artwork.txt';
  link.click();
}

// Example usage (triggering the save on button click)
document.getElementById('save-artwork').addEventListener('click', () => {
  const artist = 'John Doe';
  const title = 'Abstract Beauty';
  const description = 'A modern abstract painting.';
  const imageSrc = 'path/to/artwork.jpg'; // Replace with actual image path

  saveArtwork(artist, title, description, imageSrc);
});



