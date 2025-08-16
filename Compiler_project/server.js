const express = require('express');
const app = express();
const path = require('path');
const { exec } = require('child_process');
const fs = require('fs');

const PORT = 3000;
const compilerDir = __dirname;
const inputDSLPath = path.join(compilerDir, "input.dsl");
const outputPythonPath = path.join(compilerDir, "output.py");
const outputPlotDir = path.join(compilerDir, "plots");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use('/plots', express.static(outputPlotDir)); // Serve plot images

app.post("/compile", (req, res) => {
  const dslCode = req.body.code;

  // Step 1: Save DSL code
  fs.writeFileSync(inputDSLPath, dslCode);

  // Step 2: Run the compiler
  exec(`./dsl_compiler.exe`, { cwd: compilerDir }, (err, stdout, stderr) => {
    if (err) {
      console.error("❌ Compilation error:", stderr);
      return res.status(500).json({ console_output: "DSL compilation failed.\n" + stderr });
    }

    // Step 3: Read output.py
    let generatedPython = "";
    try {
      generatedPython = fs.readFileSync(outputPythonPath, "utf8");
    } catch (e) {
      generatedPython = "# output.py not found.";
    }

    // Step 4: Execute Python code
    exec(`python output.py`, { cwd: compilerDir }, (err2, stdout2, stderr2) => {
      const scriptOutput = err2 ? stderr2 : stdout2;

      res.json({
        generated_python: generatedPython,
        console_output: scriptOutput
      });
    });
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
