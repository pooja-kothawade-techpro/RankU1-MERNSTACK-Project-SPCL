export const importQuestionsFromPdf = async (req, res) => {
  try {
    const { testId } = req.params;
    const subject = req.body.subject || "General Awareness";
    const marks = Number(req.body.marks) || 1;
    const negativeMarks = Number(req.body.negativeMarks) || 0.25;

    if (!req.file) {
      return res.status(400).json({ message: "No PDF file uploaded" });
    }

    const pdfData = await pdfParse(req.file.buffer);
    const text = pdfData.text || "";

    const lines = text
      .split("\n")
      .map((line) => line.replace(/\s+/g, " ").trim())
      .filter(Boolean);

    const parsedQuestions = [];
    let current = null;
    let explanationBuffer = [];

    const pushCurrentQuestion = () => {
      if (
        current &&
        current.questionText &&
        Array.isArray(current.options) &&
        current.options.filter(Boolean).length >= 2
      ) {
        current.explanation = explanationBuffer.join(" ").trim();
        parsedQuestions.push({
          testId,
          questionText: current.questionText,
          options: current.options.slice(0, 4),
          correctOptionIndex:
            typeof current.correctOptionIndex === "number"
              ? current.correctOptionIndex
              : 0,
          marks,
          negativeMarks,
          subject,
          explanation: current.explanation || ""
        });
      }

      current = null;
      explanationBuffer = [];
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // New question: 1) Question text / 1. Question text / Q1) Question text / Q1. Question text
      const questionMatch = line.match(/^(?:Q\s*)?(\d+)[.)]\s+(.+)/i);
      if (questionMatch) {
        pushCurrentQuestion();
        current = {
          questionText: questionMatch[2].trim(),
          options: [],
          correctOptionIndex: null,
          explanation: ""
        };
        continue;
      }

      if (!current) {
        continue;
      }

      // Ignore stray numbering lines like "1." between question and options
      if (/^\d+[.)]$/.test(line)) {
        continue;
      }

      // Option line: A. text / A) text / (A) text
      const optionMatch = line.match(/^\(?([A-D])\)?[.)]\s+(.+)$/i);
      if (optionMatch) {
        current.options.push(optionMatch[2].trim());
        continue;
      }

      // Answer line: Answer: B / Ans: A / Correct Answer: C / Answer: B (Indian Bank)
      const answerMatch = line.match(/^(?:Ans(?:wer)?|Correct(?:\s+Answer)?)\s*[:\-]?\s*([A-D1-4])/i);
      if (answerMatch) {
        const ans = answerMatch[1].toUpperCase();
        if (["A", "B", "C", "D"].includes(ans)) {
          current.correctOptionIndex = ["A", "B", "C", "D"].indexOf(ans);
        } else {
          current.correctOptionIndex = Math.max(0, Math.min(3, Number(ans) - 1));
        }
        continue;
      }

      // Explicit explanation line
      const explicitExplanationMatch = line.match(/^(?:Explanation|Reason|Solution)\s*[:\-]?\s*(.*)$/i);
      if (explicitExplanationMatch) {
        const value = explicitExplanationMatch[1]?.trim();
        if (value) explanationBuffer.push(value);
        continue;
      }

      // After options/answer: treat remaining text as explanation until next question
      if (current.options.length > 0) {
        explanationBuffer.push(line);
      } else {
        // If PDF split the question into multiple lines before options
        current.questionText = `${current.questionText} ${line}`.trim();
      }
    }

    pushCurrentQuestion();

    if (parsedQuestions.length === 0) {
      return res.status(422).json({
        message:
          "No valid questions found in the PDF. Supported formats include: 1) Question, A. Option, B. Option, Answer: B"
      });
    }

    const inserted = await Question.insertMany(parsedQuestions);

    res.status(201).json({
      message: `Successfully imported ${inserted.length} questions`,
      count: inserted.length,
      questions: inserted
    });
  } catch (error) {
    console.error("PDF import error:", error);
    res.status(500).json({ message: error.message });
  }
};