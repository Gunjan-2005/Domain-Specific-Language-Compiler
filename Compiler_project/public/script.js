function compileDSL() {
  const dslCode = document.getElementById("dslInput").value;

  fetch("/compile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: dslCode })
  })
    .then(res => res.json())
    .then(data => {
      // Show generated Python code
      document.getElementById("pythonOutput").value =
        data.generated_python || "// No code generated.";

      // Show output text
      document.getElementById("consoleOutput").textContent =
        data.console_output || "No output.";

      // Clear and reload plot images
      const plotBox = document.getElementById("plotBox");
      plotBox.innerHTML = "<h4>📈 Plots</h4>"; // Keep heading

      for (let i = 1; i <= 5; i++) {
        const img = document.createElement("img");
        img.src = `/plots/plot${i}.png?${Date.now()}`; // Add timestamp to prevent caching

        // If image fails to load, remove it
        img.onerror = () => img.remove();

        plotBox.appendChild(img);
      }
    })
    .catch(err => {
      document.getElementById("consoleOutput").textContent =
        "Compilation failed: " + err.message;
      document.getElementById("pythonOutput").value = "// No code generated.";
    });
}
