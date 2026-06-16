import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../../api/axios';
import './Exams.css';

const defaultCategories = [
  'All',
  'SSC',
  'MPSC',
  'UPSC',
  'BANKING',
  'RAILWAY',
  'MH CET',
  'महाराष्ट्र पोलीस भरती',
  'Railways',
  'Defence',
  'State Exams',
  'Saral-Seva'
];

const Exams = () => {
  const location = useLocation();
  const [examsData, setExamsData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedExam, setSelectedExam] = useState(null);
  const [loading, setLoading] = useState(true);

  const dynamicCategories = [
    ...defaultCategories,
    ...new Set(
      examsData
        .map((e) => e.category)
        .filter((cat) => cat && !defaultCategories.some((c) => c.toLowerCase() === cat.toLowerCase()))
    )
  ];

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const response = await api.get('/exams');
        const data = response.data || [];
        setExamsData(data);

        if (data.length > 0) {
          setSelectedExam(data[0]);
        }
      } catch (error) {
        console.error('Error fetching exams:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchExams();
  }, []);

  useEffect(() => {
    if (location.state && location.state.search) {
      const searchVal = location.state.search;
      const matchedCategory = dynamicCategories.find(
        (cat) => cat.toLowerCase() === searchVal.toLowerCase()
      );

      if (matchedCategory) {
        setSelectedCategory(matchedCategory);
        setSearchTerm('');
      } else {
        setSelectedCategory('All');
        setSearchTerm(searchVal);
      }
    }
  }, [location.state, examsData]);

  const filteredExams = examsData.filter((exam) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      (exam.category && exam.category.toLowerCase() === selectedCategory.toLowerCase());

    const matchesSearch =
      exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.eligibility.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.pattern.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    if (filteredExams.length > 0) {
      const isStillInList = filteredExams.some((e) => e._id === selectedExam?._id);
      if (!isStillInList) {
        setSelectedExam(filteredExams[0]);
      }
    } else {
      setSelectedExam(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, searchTerm, examsData]);

  const handleSyllabusClick = (exam) => {
    if (exam.syllabusLink && exam.syllabusLink !== '#') {
      const url = exam.syllabusLink.startsWith('http')
        ? exam.syllabusLink
        : `${api.defaults.baseURL}${exam.syllabusLink}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      alert(`📘 Syllabus for ${exam.name} will be available soon. Stay tuned for detailed PDF and topic-wise breakdown.`);
    }
  };

  return (
    // keep your existing JSX UI exactly as-is below
    <div className="exam-page-container">{/* existing JSX */}</div>
  );
};

export default Exams;