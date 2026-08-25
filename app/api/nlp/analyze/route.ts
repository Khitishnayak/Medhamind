import { spawn } from "node:child_process";
import path from "node:path";
import { type NextRequest, NextResponse } from "next/server";

function runPythonAnalysis(text: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const pythonCode = `
import sys, json, os
sys.path.append(os.path.join(os.getcwd(), 'backend_python'))
from nlp_engine import MentalHealthNLPEngine

engine = MentalHealthNLPEngine()
text = sys.stdin.read()
result = engine.analyze(text)
print(json.dumps({"success": True, "data": result}))
`;

    const pyProcess = spawn("python3", ["-c", pythonCode], {
      cwd: process.cwd(),
      env: process.env,
    });

    let output = "";
    let errorOutput = "";

    pyProcess.stdout.on("data", (data) => {
      output += data.toString();
    });

    pyProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    pyProcess.on("close", (code) => {
      if (code !== 0) {
        return reject(
          new Error(errorOutput || `Python exited with code ${code}`)
        );
      }
      try {
        const parsed = JSON.parse(output.trim());
        resolve(parsed);
      } catch (err) {
        reject(new Error(`Failed to parse Python output: ${output}`));
      }
    });

    pyProcess.stdin.write(text);
    pyProcess.stdin.end();
  });
}

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== "string" || !text.trim()) {
      return NextResponse.json(
        { error: "Text prompt is required for NLP analysis" },
        { status: 400 }
      );
    }

    // Try fetching from Python FastAPI service if running on port 8000
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 800);

      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        return NextResponse.json(data);
      }
    } catch (_err) {
      // Fall back to direct Python script execution
    }

    // Fallback direct execution
    const result = await runPythonAnalysis(text);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("NLP Analysis Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Failed to execute Python NLP analysis",
      },
      { status: 500 }
    );
  }
}
