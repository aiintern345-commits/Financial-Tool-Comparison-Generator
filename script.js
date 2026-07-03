function generatePrompt() {

  let tool1 = document.getElementById("tool1").value;
  let tool2 = document.getElementById("tool2").value;
  let ai = document.getElementById("ai").value;
  let audience = document.getElementById("audience").value;
  let purpose = document.getElementById("purpose").value;
  let style = document.getElementById("style").value;

  // checkboxes
  let dims = [];
  document.querySelectorAll(".grid input:checked").forEach(cb => {
    dims.push(cb.value);
  });

  let recommend = document.getElementById("recommend").checked;
  let table = document.getElementById("table").checked;
  let latest = document.getElementById("latest").checked;

  let prompt = `
You are a ${ai} assistant.

Task: Compare ${tool1} vs ${tool2}.

Audience: ${audience}

Purpose: ${purpose}

Comparison Dimensions:
${dims.join(", ")}

Output Style: ${style}

Requirements:
- Keep comparison balanced and neutral
- Do not favor any tool unfairly
${recommend ? "- Include final recommendation" : ""}
${table ? "- Include a structured comparison table" : ""}
${latest ? "- Use latest available information if possible" : ""}

Final output must be clear, structured, and easy to understand.
`;

  document.getElementById("output").value = prompt;
}

function copyPrompt() {
  let text = document.getElementById("output");
  text.select();
  document.execCommand("copy");
  alert("Prompt copied successfully!");
}