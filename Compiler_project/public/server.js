const express = require('express');
const app = express();
const path = require('path');
const { exec } = require('child_process');
const fs = require('fs');

// CONFIG
const PORT = 3000;
const compilerDir = __dirname;
const inputDSLPath = path.join(compilerDir, "input.dsl");
const outputPythonPath = path.join(compilerDir, "output.py");
const outputPlotDir = path.join(compilerDir, "plots");
const compilerPath = path.join(compilerDir, "dsl_compiler.exe"); // NEW: Full path to .exe

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use('/plots', express.static(outputPlotDir));

// POST endpoint
app.post("/compile", (req, res) => {
  const dslCode = req.body.code;

  // Write DSL code
  fs.writeFileSync(inputDSLPath, dslCode);

  // Run compiler via full Windows CMD path
  exec(`cmd /c "${compilerPath}"`, (err, stdout, stderr) => {
    if (err) {
      console.error("❌ Compilation error:", stderr);
      return res.status(500).json({
        generated_python: "",
        console_output: "DSL compilation failed.\n" + stderr
      });
    }

    // Read generated Python
    let generatedPython = "";
    try {
      generatedPython = fs.readFileSync(outputPythonPath, "utf8");
    } catch (e) {
      generatedPython = "# output.py not found.";
    }

    // Run Python script
    exec(`cmd /c python output.py`, { cwd: compilerDir }, (err2, stdout2, stderr2) => {
      const scriptOutput = err2 ? stderr2 : stdout2;

      res.json({
        generated_python: generatedPython,
        console_output: scriptOutput
      });
    });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
