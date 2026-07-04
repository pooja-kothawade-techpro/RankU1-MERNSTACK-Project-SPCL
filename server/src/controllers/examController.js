import Exam from "../models/examModel.js";

export const getExams = async (req, res, next) => {
  try {
    const exams = await Exam.find().sort({ createdAt: -1 });
    res.json(exams);
  } catch (error) {
    next(error);
  }
};

export const createExam = async (req, res, next) => {
  try {
    const examData = { ...req.body };
    
    // Check if files were uploaded
    if (req.files) {
      if (req.files.syllabusPdf && req.files.syllabusPdf[0]) {
        const pdfFile = req.files.syllabusPdf[0];
        // Convert PDF buffer to base64
        const base64Pdf = pdfFile.buffer.toString('base64');
        examData.syllabusPdfBase64 = base64Pdf;
        examData.syllabusPdfName = pdfFile.originalname;
        examData.syllabusLink = `data:application/pdf;base64,${base64Pdf}`;
      }
      if (req.files.image && req.files.image[0]) {
        const imageFile = req.files.image[0];
        // Convert image buffer to base64
        const base64Image = imageFile.buffer.toString('base64');
        const mimeType = imageFile.mimetype;
        examData.image = `data:${mimeType};base64,${base64Image}`;
      }
    }
    
    // Handle image URL if no file uploaded
    if (!examData.image && req.body.imageUrl && req.body.imageUrl.trim() !== '') {
      examData.image = req.body.imageUrl.trim();
    }

    const exam = new Exam(examData);
    const savedExam = await exam.save();
    res.status(201).json(savedExam);
  } catch (error) {
    next(error);
  }
};

export const updateExam = async (req, res, next) => {
  try {
    const examData = { ...req.body };
    
    // Check if files were uploaded
    if (req.files) {
      if (req.files.syllabusPdf && req.files.syllabusPdf[0]) {
        const pdfFile = req.files.syllabusPdf[0];
        // Convert PDF buffer to base64
        const base64Pdf = pdfFile.buffer.toString('base64');
        examData.syllabusPdfBase64 = base64Pdf;
        examData.syllabusPdfName = pdfFile.originalname;
        examData.syllabusLink = `data:application/pdf;base64,${base64Pdf}`;
      }
      if (req.files.image && req.files.image[0]) {
        const imageFile = req.files.image[0];
        // Convert image buffer to base64
        const base64Image = imageFile.buffer.toString('base64');
        const mimeType = imageFile.mimetype;
        examData.image = `data:${mimeType};base64,${base64Image}`;
      }
    }
    
    // Handle image URL if no file uploaded
    if (!examData.image && req.body.imageUrl && req.body.imageUrl.trim() !== '') {
      examData.image = req.body.imageUrl.trim();
    }

    const exam = await Exam.findByIdAndUpdate(req.params.id, examData, { new: true });
    if (!exam) return res.status(404).json({ message: "Exam not found" });
    res.json(exam);
  } catch (error) {
    next(error);
  }
};

export const deleteExam = async (req, res, next) => {
  try {
    const exam = await Exam.findByIdAndDelete(req.params.id);
    if (!exam) return res.status(404).json({ message: "Exam not found" });
    res.json({ message: "Exam deleted" });
  } catch (error) {
    next(error);
  }
};