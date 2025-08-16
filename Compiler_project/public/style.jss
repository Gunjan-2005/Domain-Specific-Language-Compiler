body {
  font-family: Arial, sans-serif;
  margin: 0;
  background-color: #f4f4f4;
}

.container {
  display: flex;
  height: 60vh;
}

.editor {
  flex: 1;
  padding: 1rem;
  display: flex;
  flex-direction: column;
}

textarea {
  width: 100%;
  height: 100%;
  font-family: monospace;
  font-size: 14px;
  resize: none;
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 10px;
  background-color: #fff;
  box-sizing: border-box;
}

.button-container {
  padding: 1rem;
  background-color: #fff;
  text-align: center;
}

button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  background-color: steelblue;
  color: white;
  border: none;
  border-radius: 5px;
}

.output-section {
  display: flex;
  height: 40vh;
  padding: 1rem;
  gap: 1rem;
  box-sizing: border-box;
}

.output-box {
  flex: 1;
  background-color: white;
  border: 1px solid #ccc;
  border-radius: 4px;
  overflow: auto;
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

#plotBox {
  display: flex;
  gap: 10px;
  justify-content: center;
  align-items: center;
  flex-wrap: nowrap;
}

#plotBox img {
  width: 48%;
  height: auto;
  border-radius: 4px;
  border: 1px solid #ccc;
  object-fit: contain;
  display: block;
}